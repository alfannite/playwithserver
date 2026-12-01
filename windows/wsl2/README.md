# WSL2 (Windows Subsystem for Linux 2)

> **Inherits from:** [Windows Hub](../README.md) + [Linux Common](../../linux/common/README.md)  
> **Scope:** `.wslconfig`, `/etc/wsl.conf` (`systemd`), mirrored networking, `usbipd-win`, `ext4.vhdx` compaction, native Docker CE

[← Windows Hub](../README.md) | [WSL2 Tips & Tricks](../../tips-tricks/windows/wsl2.md) | [Home](../../README.md)

## Runbooks & Links

| Guide | Scope |
| --- | --- |
| [01-bootstrap.md](01-bootstrap.md) | `wsl --install`/`--update`, `.wslconfig` (`mirrored`, `dnsTunneling`, `autoMemoryReclaim`), `/etc/wsl.conf`, relocate to `D:` |
| [02-tools.md](02-tools.md) | `wsl.exe` lifecycle, `usbipd-win` USB passthrough, `Optimize-VHD` & `diskpart`, `wslu`, native Docker CE inside WSL2 |
| [03-hardening.md](03-hardening.md) | Hyper-V Firewall rules, isolating sandbox distros (`automount=false`, `interop=false`), BitLocker for VHDX, Docker daemon |
| [04-troubleshooting.md](04-troubleshooting.md) | Corporate VPN DNS breakage, `vmmem` RAM & VHDX bloat, `hwclock -s` drift, `WSLInterop` binfmt wipe, `0x80370102` |
| **Tips & Tricks** | [Windows Base](../../tips-tricks/windows/README.md) + [Linux Base](../../tips-tricks/linux/README.md) → [WSL2 Tips](../../tips-tricks/windows/wsl2.md) |
| **Images** | [WSL2 & Linux RootFS](../../images/windows/README.md) |
