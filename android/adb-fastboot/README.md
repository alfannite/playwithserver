# Android ADB & Fastboot Operations

> **Inherits from:** [Android Hub](../README.md)  
> **Scope:** Host Platform-Tools, Linux `udev` / Windows drivers, Wireless ADB, `scrcpy`, `dumpsys`, `logcat`, user-0 debloat, Fastboot A/B slots

[← Android Hub](../README.md) | [ADB Tips & Tricks](../../tips-tricks/android/adb-fastboot.md) | [Android Images](../../images/android/README.md) | [Home](../../README.md)

## Runbooks & Links

| Guide | Scope |
| --- | --- |
| [01-bootstrap.md](01-bootstrap.md) | Platform-Tools install, Linux `51-android.rules`, Windows Bootloader drivers, USB/Wireless ADB pairing, Fastboot check |
| [02-tools.md](02-tools.md) | `adb` (`exec-out`, `install-multiple`), `fastboot`/`fastbootd`, `scrcpy`, `dumpsys`, `logcat`, `pm`/`cmd package`, `aapt2` |
| [03-hardening.md](03-hardening.md) | Securing `~/.android/adbkey`, disabling `tcpip 5555`, auth timeout policy, AVB 2.0 `verifiedbootstate` & safe locking |
| [04-troubleshooting.md](04-troubleshooting.md) | `unauthorized`/`offline` ADB, `udev`/driver faults, Wireless ADB pairing ports, `scrcpy` encoders, A/B bootloop recovery |
| **Tips & Tricks** | [Android Base](../../tips-tricks/android/README.md) → [ADB & Fastboot Tips](../../tips-tricks/android/adb-fastboot.md) |
| **Images** | [GSI, AVD & Pixel Factory Images](../../images/android/README.md) |
