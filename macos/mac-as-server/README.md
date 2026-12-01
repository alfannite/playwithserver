# Headless 24/7 Mac Server

> **Inherits from:** [macOS Hub](../README.md) → [System Admin](../system-admin/README.md) & [Networking/Security](../networking-security/README.md)  
> **Scope:** Always-on Mac Mini (`pmset`, HDMI dummy plug, ARD/SSH, `Brewfile`, OrbStack/Colima/Lima/Tart/UTM, `tailscaled`, FileVault reboot safety)

[← macOS Hub](../README.md) | [Mac Server Tips & Tricks](../../tips-tricks/macos/mac-server.md) | [macOS Images](../../images/macos/README.md) | [Home](../../README.md)

## Runbooks & Links

| Guide | Scope |
| --- | --- |
| [01-bootstrap.md](01-bootstrap.md) | HDMI dummy plug, UPS, `pmset` 24/7 profile, SSH Remote Login, ARD/Screen Sharing over SSH tunnel, `Brewfile`, `tailscaled` |
| [02-tools.md](02-tools.md) | OrbStack vs Colima (`vz` + `virtiofs`), Lima, Tart, UTM/`utmctl`, `brew bundle`/`services`, `smartmontools`, `tailscale` |
| [03-hardening.md](03-hardening.md) | Key-only SSH, isolating VNC port `5900` to loopback/Tailscale, container-safe `pf`, controlled OS updates, disable Wi-Fi/BT |
| [04-troubleshooting.md](04-troubleshooting.md) | FileVault pre-boot lockout, external Thunderbolt/USB4 NVMe disconnects, blank/laggy Screen Sharing, OrbStack/Colima recovery |
| **Tips & Tricks** | [Mac Server Tips](../../tips-tricks/macos/mac-server.md) |
| **Images** | [Tart OCI, IPSW & Full Installer](../../images/macos/README.md) |
