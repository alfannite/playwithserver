# Windows Base Tips & Tricks

Shared PowerShell 7, Win32-OpenSSH, Windows Credential Manager, NRPT split-DNS, and TLS certificate inspection workflows **inherited by all Windows editions and WSL2**.

[← All Tips & Tricks](../README.md) | [Windows Hub](../../windows/README.md) | [Home](../../README.md)

## Derivatives Inheriting From This Guide

- [Windows Server](server.md) (Server Core recovery, PS7 over SSH, Hyper-V live VHDX resize & PS Direct, IIS cert rotation, EventLog XML)
- [Windows Workstation](workstation.md) (`gsudo` vs native `sudo.exe`, Windows Terminal Quake mode, Dev Drive/Defender cache exclusions, WinSxS cleanup)
- [WSL2](wsl2.md) *(multiple inheritance: Windows Base + [Linux Base](../linux/README.md))*

## Contents

- [SSH Config and ProxyJump Without ControlMaster](#ssh-config-and-proxyjump-without-controlmaster)
- [Windows Credential Manager CLI (cmdkey)](#windows-credential-manager-cli-cmdkey)
- [Network Metrics, DNS Cache, and NRPT Split-DNS](#network-metrics-dns-cache-and-nrpt-split-dns)
- [One-Line PowerShell TLS Certificate Inspector](#one-line-powershell-tls-certificate-inspector)
- [Clipboard Piping and Shell Productivity](#clipboard-piping-and-shell-productivity)

## SSH Config and ProxyJump Without ControlMaster

Store structured host aliases in `%USERPROFILE%\.ssh\config` so `ssh`, `scp`, `sftp`, and VS Code Remote-SSH share settings cleanly:

`[NON-ROOT]`
```sshconfig
Host prod-bastion
    HostName 198.51.100.20
    User opsadmin
    IdentityFile ~/.ssh/id_ed25519
    IdentitiesOnly yes

Host 10.20.*
    User opsadmin
    ProxyJump prod-bastion
    IdentityFile ~/.ssh/id_ed25519
    IdentitiesOnly yes

Host *
    ServerAliveInterval 60
    ServerAliveCountMax 3
    AddKeysToAgent yes
```

> [!WARNING]
> OpenSSH `ControlMaster` / `ControlPersist` Unix domain socket multiplexing is **not** reliably supported on Win32-OpenSSH (`ssh.exe`). Omit or guard `ControlMaster` directives when sharing `~/.ssh/config` from Linux/macOS, or Windows connections fail with `getsockname failed` / `mux_client_request_session`.

## Windows Credential Manager CLI (cmdkey)

Manage cached SMB, RDP, and Git credentials from CLI instead of Control Panel:

`[NON-ROOT]`
```powershell
cmdkey /list
cmdkey /add:srv-file-01.corp.example.com /user:CORP\opsadmin /pass:*
cmdkey /delete:srv-file-01.corp.example.com
```

## Network Metrics, DNS Cache, and NRPT Split-DNS

`[NON-ROOT]` / `[ROOT]`
```powershell
# Inspect cached DNS records and remaining TTLs [NON-ROOT]
Get-DnsClientCache | Format-Table Entry, Type, Status, TimeToLive, Data -AutoSize
Clear-DnsClientCache

# Inspect IPv4 interface metrics (lower metric = higher route priority) [NON-ROOT]
Get-NetIPInterface -AddressFamily IPv4 | Sort-Object InterfaceMetric |
    Format-Table ifIndex, InterfaceAlias, InterfaceMetric, Dhcp, ConnectionState

# Route internal DNS suffix strictly through internal DNS servers [ROOT]
Add-DnsClientNrptRule -Namespace ".lab.internal" -NameServers "10.20.10.5"
Get-DnsClientNrptRule
```

## One-Line PowerShell TLS Certificate Inspector

Check expiration date, issuer, and subject of any HTTPS endpoint without `openssl`:

`[NON-ROOT]`
```powershell
function Get-TlsCert($TargetHost, $Port = 443) {
    $tcp = [System.Net.Sockets.TcpClient]::new($TargetHost, $Port)
    $ssl = [System.Net.Security.SslStream]::new($tcp.GetStream(), $false, { $true })
    $ssl.AuthenticateAsClient($TargetHost)
    $cert = [System.Security.Cryptography.X509Certificates.X509Certificate2]::new($ssl.RemoteCertificate)
    $ssl.Dispose(); $tcp.Dispose()
    $cert | Select-Object Subject, Issuer, NotBefore, NotAfter, Thumbprint
}
Get-TlsCert "github.com"
```

## Clipboard Piping and Shell Productivity

`[NON-ROOT]`
```powershell
Get-Content "$env:USERPROFILE\.ssh\id_ed25519.pub" | Set-Clipboard
Get-Clipboard | ConvertFrom-Json
ii .   # Open current folder in Explorer
```
