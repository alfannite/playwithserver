# Android Mobile Networking & Traffic Ops

> **Inherits from:** [Android Hub](../README.md)  
> **Scope:** Android single-`VpnService` slot, Private DNS (DoT), WireGuard / Tailscale, PCAPdroid, `gnirehtet` USB reverse tethering, `adb forward`/`reverse`, `ip`/`ss`

[← Android Hub](../README.md) | [Android Base Tips](../../tips-tricks/android/README.md) | [Home](../../README.md)

## Runbooks & Links

| Guide | Scope |
| --- | --- |
| [01-bootstrap.md](01-bootstrap.md) | Single-`VpnService` constraint, Private DNS (DoT via ADB), WireGuard & Tailscale, PCAPdroid, `gnirehtet`, `ip`/`ss` |
| [02-tools.md](02-tools.md) | PCAPdroid + `PCAPdroid-mitm`, WireGuard/Tailscale CLI audit, `gnirehtet`, `adb forward`/`reverse`, `dnsresolver`, rooted `tcpdump` |
| [03-hardening.md](03-hardening.md) | Strict DoT (`hostname`), Always-On VPN vs LAN SSH, revoking PCAPdroid MITM user CA, purging `adb forward/reverse`, ACLs |
| [04-troubleshooting.md](04-troubleshooting.md) | DoT captive portals, 464XLAT/CGNAT MTU 1280 stalls, PCAPdroid TLS pinning, `gnirehtet` `127.0.0.53` DNS, policy routing |
| **Tips & Tricks** | [Android Base Tips](../../tips-tricks/android/README.md) (464XLAT/CGNAT, single-VPN workarounds) · [Root/Shizuku Tips](../../tips-tricks/android/root-shizuku.md) (PCAPdroid live stream) |
