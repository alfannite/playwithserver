# Windows Server (2019 / 2022 / 2025)

> **Inherits from:** [Windows Hub](../README.md)  
> **Scope:** Server Core & Desktop Experience (`sconfig`, Hyper-V, AD/RSAT, IIS, Storage Spaces, WinRM HTTPS, OpenSSH Server)

[← Windows Hub](../README.md) | [Server Tips & Tricks](../../tips-tricks/windows/server.md) | [Windows Images](../../images/windows/README.md) | [Home](../../README.md)

## Runbooks & Links

| Guide | Scope |
| --- | --- |
| [01-bootstrap.md](01-bootstrap.md) | `sconfig`, static IP/DNS, PowerShell 7 & `PSWindowsUpdate`, OpenSSH Server + ACLs, WinRM HTTPS, `w32tm`, Hyper-V |
| [02-tools.md](02-tools.md) | Hyper-V CLI, AD/RSAT (`dcdiag`, `repadmin`), IIS (`IISAdministration`, `appcmd`), Storage Spaces, `Get-WinEvent`, WinRM |
| [03-hardening.md](03-hardening.md) | OpenSSH, WinRM/RDP NLA, SMB signing & SMBv1 removal, TLS/Schannel, Firewall, Script Block Logging, LSA `RunAsPPL` |
| [04-troubleshooting.md](04-troubleshooting.md) | OpenSSH ACL/BOM, WinRM 5986, AD secure channel, IIS 500/503, Hyper-V `0x80070005`, Storage Spaces, DISM/SFC |
| **Tips & Tricks** | [Windows Base](../../tips-tricks/windows/README.md) → [Windows Server Tips](../../tips-tricks/windows/server.md) |
| **Images** | [Windows Server Eval ISO, VHD & VirtIO Drivers](../../images/windows/README.md) |
