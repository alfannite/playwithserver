# Android Administration & Edge-Server Hub

Operational field manual for administering Android devices via ADB/Fastboot, turning spare phones into 24/7 Termux Linux servers, managing Root/Shizuku privileges, and running mobile networking/VPN tools.

[← Home](../README.md) | [Android Tips & Tricks](../tips-tricks/android/README.md) | [Android Images](../images/android/README.md)

## Variant Guides

| Variant | Target Scope | Bootstrap | Tools | Hardening | Troubleshooting | Tips |
| --- | --- | --- | --- | --- | --- | --- |
| `adb-fastboot` | Wireless ADB, `scrcpy`, `dumpsys`, `logcat`, user-0 debloat, A/B | [01 Bootstrap](adb-fastboot/01-bootstrap.md) | [02 Tools](adb-fastboot/02-tools.md) | [03 Hardening](adb-fastboot/03-hardening.md) | [04 Troubleshooting](adb-fastboot/04-troubleshooting.md) | [ADB Tips](../tips-tricks/android/adb-fastboot.md) |
| `termux-linux` | F-Droid Termux, OpenSSH, `proot-distro`, `runit`, `cloudflared` | [01 Bootstrap](termux-linux/01-bootstrap.md) | [02 Tools](termux-linux/02-tools.md) | [03 Hardening](termux-linux/03-hardening.md) | [04 Troubleshooting](termux-linux/04-troubleshooting.md) | [Termux Tips](../tips-tricks/android/termux.md) |
| `root-shizuku-ops` | Shizuku `uid=2000`, Magisk/KernelSU, ACC 50–60% cap, `iptables` | [01 Bootstrap](root-shizuku-ops/01-bootstrap.md) | [02 Tools](root-shizuku-ops/02-tools.md) | [03 Hardening](root-shizuku-ops/03-hardening.md) | [04 Troubleshooting](root-shizuku-ops/04-troubleshooting.md) | [Root/Shizuku Tips](../tips-tricks/android/root-shizuku.md) |
| `mobile-networking` | PCAPdroid, WireGuard/Tailscale, `gnirehtet`, Private DNS | [01 Bootstrap](mobile-networking/01-bootstrap.md) | [02 Tools](mobile-networking/02-tools.md) | [03 Hardening](mobile-networking/03-hardening.md) | [04 Troubleshooting](mobile-networking/04-troubleshooting.md) | [Base Tips](../tips-tricks/android/README.md) |

## Capability Matrix: Non-Root ADB vs Shizuku vs Termux vs Root

| Capability | Non-Root ADB | Shizuku (`uid=2000`) | Termux (F-Droid) | Root (`uid=0`) |
| --- | --- | --- | --- | --- |
| Requires unlocked bootloader | No | No | No | Yes |
| Breaks banking / Play Integrity | No | No | No | Often |
| Disable/uninstall bloatware (`user 0`) | Yes | Yes (`rish`/Canta/Hail) | No | Yes |
| Disable Android 12+ Phantom Killer | Yes (`device_config`) | Yes (`rish`) | No (via ADB/Shizuku) | Yes |
| Run SSH server & cron/services | No | No | Yes (`sshd` port >1024) | Yes (ports <1024, chroot) |
| Hardware battery charge cap (50–60%) | No | No | No | Yes (ACC) |
| Full `iptables`/`nftables` firewall | No | No | No | Yes (AFWall+/`iptables`) |
| Packet capture (PCAP) | Partial | No | No | Yes (`tcpdump` / PCAPdroid root) |

> [!CAUTION]
> Never install Termux from the Google Play Store. Always install Termux and `Termux:Boot` from F-Droid or the official GitHub Releases page so signatures and repositories match.

## Related Scripts

- [scripts/android/termux-pocket-server.sh](../scripts/android/termux-pocket-server.sh) — Bootstrap Termux with OpenSSH, `tmux`, `termux-services`, wake-lock, and core ops CLI tools
- [scripts/android/adb-device-audit.sh](../scripts/android/adb-device-audit.sh) — Pull battery health, thermal state, storage, network interfaces, and running services over ADB
