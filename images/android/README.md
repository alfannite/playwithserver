# Android Images (GSI, AVD, Pixel Factory & Termux APKs)

> **Inherits from:** [Images Catalog Root](../README.md)

Official Android system images for virtualization, emulator labs, bootloader recovery, and Termux pocket-server deployments: **Generic System Images (GSI)**, **AVD emulator images**, **Google Pixel Factory Images**, and **Termux / F-Droid APKs**.

[← Images Catalog](../README.md) | [Android Hub](../../android/README.md) | [Home](../../README.md)

## Official Sources & Formats

| Image / Package | Format | Primary Use Case | Official Source / URL |
| --- | --- | --- | --- |
| **Android GSI Releases** | `system.img` (AOSP Treble) | Cross-device AOSP validation & clean test builds | [developer.android.com/topic/generic-system-image/releases](https://developer.android.com/topic/generic-system-image/releases) |
| **Google Pixel Factory Images** | Full `.zip` (`boot.img`, `init_boot.img`, `vbmeta.img`) | Exact stock `boot`/`init_boot` extraction for Magisk/KernelSU or unbricking | [developers.google.com/android/images](https://developers.google.com/android/images) |
| **AVD System Images** | QEMU/Emulator system images | Automated headless CI/CD Android testing | `sdkmanager "system-images;android-35;google_apis;arm64-v8a"` |
| **Termux App (v0.118.3)** | Direct GitHub-signed `.apk` | `arm64-v8a` / `universal` | [arm64-v8a.apk](https://github.com/termux/termux-app/releases/download/v0.118.3/termux-app_v0.118.3%2Bgithub-debug_arm64-v8a.apk) · [all releases](https://github.com/termux/termux-app/releases) |

> [!CAUTION]
> Always download `Termux`, `Termux:Boot`, and `Termux:API` from the **same** signing source (either all from GitHub Releases or all from F-Droid). Never install Termux from Google Play Store.
