# Windows Administration Hub

Operational reference for Windows Server, Windows 10/11 Pro workstations, and WSL2 environments using PowerShell 7, native CIM/WMI, OpenSSH, and Sysinternals.

[← Home](../README.md) | [Windows Tips & Tricks](../tips-tricks/windows/README.md) | [Windows Images](../images/windows/README.md)

## Variant Guides

| Variant | Target Environment | Bootstrap | Tools | Hardening | Troubleshooting | Tips |
| --- | --- | --- | --- | --- | --- | --- |
| `server` | Windows Server 2019/2022/2025 | [01 Bootstrap](server/01-bootstrap.md) | [02 Tools](server/02-tools.md) | [03 Hardening](server/03-hardening.md) | [04 Troubleshooting](server/04-troubleshooting.md) | [Server Tips](../tips-tricks/windows/server.md) |
| `workstation` | Windows 10/11 Pro/Enterprise | [01 Bootstrap](workstation/01-bootstrap.md) | [02 Tools](workstation/02-tools.md) | [03 Hardening](workstation/03-hardening.md) | [04 Troubleshooting](workstation/04-troubleshooting.md) | [Workstation Tips](../tips-tricks/windows/workstation.md) |
| `wsl2` | WSL2 Linux guests (inherits Windows + Linux) | [01 Bootstrap](wsl2/01-bootstrap.md) | [02 Tools](wsl2/02-tools.md) | [03 Hardening](wsl2/03-hardening.md) | [04 Troubleshooting](wsl2/04-troubleshooting.md) | [WSL2 Tips](../tips-tricks/windows/wsl2.md) |

## Shell and Environment Selection

| Environment | Shell / Binary | Best Used For | Key Limitation |
| --- | --- | --- | --- |
| PowerShell 7+ (`pwsh`) | `pwsh.exe` | Cross-platform scripting, parallel pipelines, modern modules, JSON/REST | Legacy Server modules may require `-UseWindowsPowerShell` |
| Windows PowerShell 5.1 | `powershell.exe` | Built-in Server Core modules (`ServerManager`, older AD/IIS/Hyper-V) | Frozen feature set; UTF-16LE `Out-File` default |
| Command Prompt (`cmd`) | `cmd.exe` | Legacy batch wrappers, `mklink`, `icacls`, `bcdedit`, `netsh` | Text-only parsing; fragile escaping |
| WSL2 (`wsl.exe`) | Linux ELF in lightweight Hyper-V VM | Linux CLIs (`jq`, `awk`, `ssh`, `ansible`, `kubectl`, Docker CE) | `/mnt/c` I/O is 10x–30x slower than native `ext4` (`~`) |

## Modern PowerShell vs Legacy CMD Translation

| Task | Modern PowerShell (Preferred) | Legacy CMD / Utility |
| --- | --- | --- |
| Listening TCP ports & PID | `Get-NetTCPConnection -State Listen \| Select LocalAddress,LocalPort,OwningProcess` | `netstat -ano` |
| IP addresses & interfaces | `Get-NetIPAddress -AddressFamily IPv4` | `ipconfig /all` |
| Routing table | `Get-NetRoute -AddressFamily IPv4` | `route print` |
| DNS query | `Resolve-DnsName example.com -Type AAAA` | `nslookup example.com` |
| Port reachability test | `Test-NetConnection -ComputerName 10.0.0.10 -Port 443` | `telnet 10.0.0.10 443` |
| Firewall rules | `Get-NetFirewallRule -Enabled True` | `netsh advfirewall firewall show rule name=all` |
| Services | `Get-Service`, `Restart-Service` | `sc query`, `net start` |
| Disks & volumes | `Get-Disk`, `Get-Partition`, `Get-Volume` | `diskpart` |
| Event Logs | `Get-WinEvent -FilterHashtable @{LogName='System'; Level=2}` | `wevtutil qe System` |
| System hardware / OS info | `Get-CimInstance Win32_OperatingSystem` | `wmic os get *` (removed in Win11 24H2) |

> [!WARNING]
> `wmic.exe` is removed in Windows 11 24H2 and Windows Server 2025. Always use `Get-CimInstance` instead of `wmic` or legacy `Get-WmiObject` (unavailable in PowerShell 7).

## Related Scripts

- [scripts/windows/windows-ops-bootstrap.ps1](../scripts/windows/windows-ops-bootstrap.ps1) — Install PowerShell 7, Git, Sysinternals, and admin CLI packages via `winget`
- [scripts/windows/wsl2-compact-vhdx.ps1](../scripts/windows/wsl2-compact-vhdx.ps1) — Safely shut down WSL2 and reclaim unused space from `ext4.vhdx`
