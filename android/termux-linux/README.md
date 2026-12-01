# Termux Pocket Linux Server

> **Inherits from:** [Android Hub](../README.md) + [Linux Common](../../linux/common/README.md)  
> **Scope:** F-Droid Termux + `Termux:Boot` + `Termux:API`, OpenSSH port `8022`, Phantom Process Killer bypass, `termux-services` (`runit`), `proot-distro`, `cloudflared`

[← Android Hub](../README.md) | [Termux Tips & Tricks](../../tips-tricks/android/termux.md) | [Android Images](../../images/android/README.md) | [Home](../../README.md)

## Runbooks & Links

| Guide | Scope |
| --- | --- |
| [01-bootstrap.md](01-bootstrap.md) | F-Droid Termux & add-ons, `termux-change-repo`, OpenSSH key-only `8022`, Phantom Process Killer & Doze fix, `Termux:Boot` |
| [02-tools.md](02-tools.md) | `pkg`, `openssh`, `termux-services` (`sv`), `proot-distro`, `cloudflared` (`--protocol http2`), `termux-api`, `tmux` |
| [03-hardening.md](03-hardening.md) | `sshd_config` key-only, binding local services to `127.0.0.1`, `cloudflared` Zero Trust Access, `/sdcard` & `proot` isolation |
| [04-troubleshooting.md](04-troubleshooting.md) | `signal 9` Phantom Killer vs `lmkd`, `Termux:Boot` FBE/Doze issues, `runit` `supervise/ok`, `sshd -D -d`, `proot-distro` DNS |
| **Tips & Tricks** | [Android Base](../../tips-tricks/android/README.md) + [Linux Base](../../tips-tricks/linux/README.md) → [Termux Tips](../../tips-tricks/android/termux.md) |
| **Scripts** | [scripts/android/termux-pocket-server.sh](../../scripts/android/termux-pocket-server.sh) |
