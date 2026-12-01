<#
.SYNOPSIS
Starts the local playwithserver OS Images & Terminal Downloader companion portal.

.DESCRIPTION
Serves docs/ on http://127.0.0.1:<Port>/ and exposes a strictly allowlisted
/api/proxy endpoint for URLs listed in docs/catalog.json so browser Folder
Picker (showDirectoryPicker) downloads can stream multi-GB ISOs directly into
any chosen local folder without cross-origin CORS blocks.

.PARAMETER Port
Loopback TCP port to listen on (default: 8765).

.PARAMETER OpenBrowser
Automatically open the portal URL in the default browser after startup.

.EXAMPLE
.\scripts\images-portal.ps1

.EXAMPLE
.\scripts\images-portal.ps1 -Port 8765 -OpenBrowser
#>
[CmdletBinding()]
param(
    [ValidateRange(1024, 65535)]
    [int]$Port = 8765,
    [switch]$OpenBrowser
)

$ErrorActionPreference = 'Stop'

try {
    [Net.ServicePointManager]::SecurityProtocol = [Net.SecurityProtocolType]::Tls12 -bor 12288
} catch {
    try { [Net.ServicePointManager]::SecurityProtocol = [Net.SecurityProtocolType]::Tls12 } catch {}
}

$RepoRoot = Split-Path -Parent (Split-Path -Parent $PSCommandPath)
$DocsDir = Join-Path $RepoRoot 'docs'
$CatalogPath = Join-Path $DocsDir 'catalog.json'

if (-not (Test-Path -LiteralPath $CatalogPath)) {
    throw "Cannot locate catalog at $CatalogPath"
}

$CatalogJson = Get-Content -LiteralPath $CatalogPath -Raw -Encoding UTF8 | ConvertFrom-Json
$AllowedUrls = [System.Collections.Generic.HashSet[string]]::new([System.StringComparer]::Ordinal)
foreach ($entry in $CatalogJson.entries) {
    if ($entry.url) { [void]$AllowedUrls.Add([string]$entry.url) }
    if ($entry.checksumUrl) { [void]$AllowedUrls.Add([string]$entry.checksumUrl) }
}

$MimeTypes = @{
    '.html' = 'text/html; charset=utf-8'
    '.css'  = 'text/css; charset=utf-8'
    '.js'   = 'application/javascript; charset=utf-8'
    '.json' = 'application/json; charset=utf-8'
    '.svg'  = 'image/svg+xml'
    '.png'  = 'image/png'
    '.ico'  = 'image/x-icon'
}

$Listener = [System.Net.HttpListener]::new()
$Prefix = "http://127.0.0.1:$Port/"
$Listener.Prefixes.Add($Prefix)
$Listener.Start()

Add-Type -AssemblyName System.Net.Http -ErrorAction SilentlyContinue
$HttpHandler = [System.Net.Http.HttpClientHandler]::new()
$HttpHandler.AllowAutoRedirect = $true
$HttpClient = [System.Net.Http.HttpClient]::new($HttpHandler)
$HttpClient.Timeout = [TimeSpan]::FromHours(4)
$HttpClient.DefaultRequestHeaders.UserAgent.ParseAdd('playwithserver-images-portal/1.0')

Write-Host "playwithserver Images Portal listening at $Prefix"
Write-Host "Allowlisted catalog URLs: $($AllowedUrls.Count) | Press Ctrl+C to stop."

if ($OpenBrowser) {
    Start-Process $Prefix
}

try {
    while ($Listener.IsListening) {
        $Context = $Listener.GetContext()
        $Request = $Context.Request
        $Response = $Context.Response
        try {
            $RelPath = $Request.Url.AbsolutePath

            if ($RelPath -eq '/api/health') {
                $Payload = '{"ok":true,"mode":"local-companion"}'
                $Buf = [System.Text.Encoding]::UTF8.GetBytes($Payload)
                $Response.StatusCode = 200
                $Response.ContentType = 'application/json; charset=utf-8'
                $Response.ContentLength64 = $Buf.Length
                $Response.OutputStream.Write($Buf, 0, $Buf.Length)
                continue
            }

            if ($RelPath -eq '/api/proxy') {
                $TargetUrl = $Request.QueryString['url']
                if ([string]::IsNullOrWhiteSpace($TargetUrl) -or -not $AllowedUrls.Contains($TargetUrl)) {
                    $ErrBytes = [System.Text.Encoding]::UTF8.GetBytes('URL not present in docs/catalog.json allowlist')
                    $Response.StatusCode = 403
                    $Response.ContentType = 'text/plain; charset=utf-8'
                    $Response.ContentLength64 = $ErrBytes.Length
                    $Response.OutputStream.Write($ErrBytes, 0, $ErrBytes.Length)
                    continue
                }

                $Upstream = $HttpClient.GetAsync($TargetUrl, [System.Net.Http.HttpCompletionOption]::ResponseHeadersRead).GetAwaiter().GetResult()
                try {
                    if (-not $Upstream.IsSuccessStatusCode) {
                        $Response.StatusCode = [int]$Upstream.StatusCode
                        continue
                    }
                    $Response.StatusCode = 200
                    $Response.ContentType = if ($Upstream.Content.Headers.ContentType) { $Upstream.Content.Headers.ContentType.ToString() } else { 'application/octet-stream' }
                    if ($Upstream.Content.Headers.ContentLength.HasValue) {
                        $Response.ContentLength64 = $Upstream.Content.Headers.ContentLength.Value
                    } else {
                        $Response.SendChunked = $true
                    }
                    $Stream = $Upstream.Content.ReadAsStreamAsync().GetAwaiter().GetResult()
                    try {
                        $Buffer = New-Object byte[] 65536
                        while (($Read = $Stream.Read($Buffer, 0, $Buffer.Length)) -gt 0) {
                            $Response.OutputStream.Write($Buffer, 0, $Read)
                        }
                    } finally {
                        $Stream.Dispose()
                    }
                } finally {
                    $Upstream.Dispose()
                }
                continue
            }

            if ($RelPath -eq '/') { $RelPath = '/index.html' }
            $SafeRel = $RelPath.TrimStart('/').Replace('/', '\')
            $Resolved = [System.IO.Path]::GetFullPath((Join-Path $DocsDir $SafeRel))
            $DocsFull = [System.IO.Path]::GetFullPath($DocsDir)
            if (-not $Resolved.StartsWith($DocsFull, [System.StringComparison]::OrdinalIgnoreCase) -or -not (Test-Path -LiteralPath $Resolved -PathType Leaf)) {
                $Response.StatusCode = 404
                continue
            }

            $Ext = [System.IO.Path]::GetExtension($Resolved).ToLowerInvariant()
            $Response.ContentType = if ($MimeTypes.ContainsKey($Ext)) { $MimeTypes[$Ext] } else { 'application/octet-stream' }
            $FileBytes = [System.IO.File]::ReadAllBytes($Resolved)
            $Response.StatusCode = 200
            $Response.ContentLength64 = $FileBytes.Length
            $Response.OutputStream.Write($FileBytes, 0, $FileBytes.Length)
        } catch {
            if ($Response.OutputStream.CanWrite) {
                try { $Response.StatusCode = 502 } catch {}
            }
        } finally {
            try { $Response.Close() } catch {}
        }
    }
} finally {
    $HttpClient.Dispose()
    $Listener.Stop()
    $Listener.Close()
}
