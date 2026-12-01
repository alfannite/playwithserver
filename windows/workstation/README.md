# Windows Workstation (10 / 11 Pro & Enterprise)

> **Inherits from:** [Windows Hub](../README.md)  
> **Scope:** Admin jumpbox & dev workstation (`winget`/`scoop`, PowerShell 7, `ssh-agent`, Sysinternals, `netsh`, BitLocker, Defender ASR/HVCI)

[← Windows Hub](../README.md) | [Workstation Tips & Tricks](../../tips-tricks/windows/workstation.md) | [Windows Images](../../images/windows/README.md) | [Home](../../README.md)

## Runbooks & Links

| Guide | Scope |
| --- | --- |
| [01-bootstrap.md](01-bootstrap.md) | `winget` & `scoop`, PowerShell 7 `$PROFILE`, Windows `ssh-agent`, safe AppX debloat, Long Paths & Developer Mode |
| [02-tools.md](02-tools.md) | `winget`/`scoop`, Sysinternals (`procmon64`, `procexp64`, `tcpvcon64`, `handle64`, `RAMMap64`, `autorunsc64`, `sigcheck64`), `netsh`, DISM/SFC |
| [03-hardening.md](03-hardening.md) | BitLocker XTS-AES-256, Defender ASR rules & PUA, HVCI/LSA `RunAsPPL`, Firewall/LLMNR/SMBv1, UAC & audit logging |
| [04-troubleshooting.md](04-troubleshooting.md) | `winget`/`scoop` repair, `ssh-agent`/key ACLs, file locks & Nonpaged Pool leaks, `portproxy`, DISM/SFC, BSOD minidumps |
| **Tips & Tricks** | [Windows Base](../../tips-tricks/windows/README.md) → [Workstation Tips](../../tips-tricks/windows/workstation.md) |
| **Images** | [Windows 11 ISO & Tools](../../images/windows/README.md) |
