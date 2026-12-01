# Windows Server Tips & Tricks

> **Inherits from:** [Windows Base Tips & Tricks](README.md)

High-signal operational patterns for Windows Server 2019, 2022, and 2025: Server Core recovery, PowerShell 7 remoting over SSH, Hyper-V live maintenance, IIS zero-downtime cert rotation, Event Log XML extraction, and NTFS/power tuning.

[← Windows Tips & Tricks](README.md) | [Windows Server Hub](../../windows/server/README.md) | [Home](../../README.md)

## Contents

- [Server Core Survival and Built-In Tools](#server-core-survival-and-built-in-tools)
- [PowerShell 7 Remoting Over SSH](#powershell-7-remoting-over-ssh)
- [Hyper-V Performance and Live Operations](#hyper-v-performance-and-live-operations)
- [IIS Zero-Downtime Certificate Rotation and Worker Triage](#iis-zero-downtime-certificate-rotation-and-worker-triage)
- [Event Log XML Extraction and Retention](#event-log-xml-extraction-and-retention)
- [NTFS 8.3 Names and High-Performance Power Plan](#ntfs-83-names-and-high-performance-power-plan)

## Server Core Survival and Built-In Tools

If you accidentally close the only console window on Server Core, press `Ctrl+Shift+Esc` -> **File -> Run new task** -> `pwsh` (check administrative privileges). Built-in console mini-GUIs available on Server Core (`[ROOT]`): `taskmgr`, `regedit`, `notepad`, `msinfo32`, `intl.cpl`, `timedate.cpl`.

Add MMC snap-ins (`diskmgmt.msc`, `perfmon.msc`, `eventvwr.msc`) without full Desktop Experience (`[ROOT]` `[REBOOT]`):

```powershell
Add-WindowsCapability -Online -Name ServerCore.AppCompatibility~~~~0.0.1.0
Restart-Computer
```

## PowerShell 7 Remoting Over SSH

Add this subsystem line to `C:\ProgramData\ssh\sshd_config` (`[ROOT]`):

```text
Subsystem powershell C:/PROGRA~1/PowerShell/7/pwsh.exe -sshs -NoLogo -NoProfile
```

> [!WARNING]
> Win32-OpenSSH fails on spaces inside `Subsystem` paths (`C:\Program Files\...`). Always use the 8.3 short path (`C:/PROGRA~1/PowerShell/7/pwsh.exe`), verify via `cmd /c for %I in ("C:\Program Files\PowerShell\7\pwsh.exe") do @echo %~sI`, and restart `sshd`.

Connect from any workstation (`[NON-ROOT]`):

```powershell
Enter-PSSession -HostName srv-app-01.corp.example.com -UserName administrator -KeyFilePath ~/.ssh/id_ed25519
```

## Hyper-V Performance and Live Operations

`[ROOT]`
```powershell
# Disable Dynamic Memory on latency-sensitive SQL/K8s VMs and inspect NUMA
Set-VMMemory -VMName "srv-sql-01" -DynamicMemoryEnabled $false -StartupBytes 32GB
Get-VMHostNumaNode | Format-Table NodeId, ProcessorsAvailability, MemoryAvailable, MemoryTotal

# Enable Nested Virtualization (VM must be Off)
Set-VMProcessor -VMName "lab-host-01" -ExposeVirtualizationExtensions $true
Get-VMNetworkAdapter -VMName "lab-host-01" | Set-VMNetworkAdapter -MacAddressSpoofing On

# Live-resize a Gen 2 SCSI VHDX without rebooting
Resize-VHD -Path "D:\Hyper-V\Virtual Hard Disks\srv-app-01.vhdx" -SizeBytes 120GB
# Inside Windows guest:
Update-HostStorageCache
Resize-Partition -DriveLetter C -Size (Get-PartitionSupportedSize -DriveLetter C).SizeMax

# Connect without networking over Hyper-V VMBus (PowerShell Direct)
Enter-PSSession -VMName "srv-app-01" -Credential (Get-Credential)
```

## IIS Zero-Downtime Certificate Rotation and Worker Triage

`[ROOT]`
```powershell
Import-Module IISAdministration
$newThumb = (Get-ChildItem Cert:\LocalMachine\My |
    Where-Object Subject -like "*example.com*" |
    Sort-Object NotAfter -Descending |
    Select-Object -First 1).Thumbprint

$sm = Get-IISServerManager
foreach ($site in $sm.Sites) {
    foreach ($binding in $site.Bindings | Where-Object { $_.Protocol -eq 'https' -and $_.Host -like '*example.com' }) {
        $binding.CertificateHash = [byte[]]::new(20)
        for ($i = 0; $i -lt 20; $i++) {
            $binding.CertificateHash[$i] = [Convert]::ToByte($newThumb.Substring($i * 2, 2), 16)
        }
        $binding.CertificateStoreName = "My"
    }
}
$sm.CommitChanges()

# Map w3wp.exe PIDs to AppPools and find requests stalled > 2s
& "$env:SystemRoot\System32\inetsrv\appcmd.exe" list wp
& "$env:SystemRoot\System32\inetsrv\appcmd.exe" list request /elapsed:2000
```

## Event Log XML Extraction and Retention

Positional `$_.Properties[N].Value` indices shift across builds. Parse event XML for schema-stable field names (`[ROOT]`):

```powershell
Get-WinEvent -FilterHashtable @{ LogName = 'Security'; Id = 4624; StartTime = (Get-Date).AddHours(-1) } -MaxEvents 20 |
    ForEach-Object {
        $xml = [xml]$_.ToXml()
        $data = @{}
        foreach ($d in $xml.Event.EventData.Data) { $data[$d.Name] = $d.'#text' }
        [PSCustomObject]@{
            Time      = $_.TimeCreated
            User      = $data['TargetUserName']
            LogonType = $data['LogonType']
            SourceIP  = $data['IpAddress']
            AuthPkg   = $data['AuthenticationPackageName']
        }
    } | Format-Table -AutoSize

# Expand default 20 MB EVTX cap so busy servers do not wrap logs in hours
wevtutil sl Security /ms:1073741824
wevtutil sl System /ms:268435456
wevtutil sl Application /ms:268435456
wevtutil sl "Microsoft-Windows-PowerShell/Operational" /ms:268435456
```

## NTFS 8.3 Names and High-Performance Power Plan

`[ROOT]`
```powershell
# Disable 8.3 short names on high-file-count data volumes ONLY (leave enabled on C:)
fsutil 8dot3name query D:
fsutil 8dot3name set D: 1
fsutil behavior query disablelastaccess

# Switch bare-metal servers from Balanced to High Performance power plan
powercfg /getactivescheme
powercfg /setactive 8c5e7fda-e8bf-4a96-9a85-a6e23a8c635c
```

> [!WARNING]
> Never disable 8.3 short names globally (`fsutil 8dot3name set 1`) on `C:`; OpenSSH `Subsystem` paths (`PROGRA~1`) and legacy MSI installers rely on 8.3 resolution.
