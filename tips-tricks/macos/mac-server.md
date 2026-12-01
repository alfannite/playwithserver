# Headless 24/7 Mac Server Tips & Tricks

> **Inherits from:** [macOS Base Tips & Tricks](README.md) → [Apple Silicon](apple-silicon.md) / [Intel](intel.md)

Practical patterns for running a Mac Mini 24/7 headless: surviving FileVault reboots, preventing external Thunderbolt/USB4 NVMe disconnects, smooth Screen Sharing with HDMI dummy plugs, pre-login volume mounting, and native HID UPS shutdowns.

[← macOS Tips & Tricks](README.md) | [Mac Server Hub](../../macos/mac-as-server/README.md) | [Home](../../README.md)

## Contents

- [Solving the FileVault Unattended Reboot Trap](#solving-the-filevault-unattended-reboot-trap)
- [Preventing External Thunderbolt and USB4 NVMe Disconnects](#preventing-external-thunderbolt-and-usb4-nvme-disconnects)
- [Headless Screen Sharing Without Lag](#headless-screen-sharing-without-lag)
- [Mounting External Volumes Before User Login](#mounting-external-volumes-before-user-login)
- [Auto-Starting User-Session Services Safely](#auto-starting-user-session-services-safely)
- [UPS Graceful Shutdown and Power Draw Profiling](#ups-graceful-shutdown-and-power-draw-profiling)

## Solving the FileVault Unattended Reboot Trap

When FileVault encrypts `/`, reboots stall at the pre-boot unlock screen before `sshd` or `tailscaled` start. Choose one strategy:

| Strategy | Unattended Power-Loss Recovery | Data-at-Rest Protection | Best Use Case |
| --- | --- | --- | --- |
| **1. `fdesetup authrestart`** | Planned reboots only | Full boot + data encryption | Dual-UPS / supervised colocation |
| **2. Split Encrypted APFS Data Volume** | 100% unattended boot into SSH + Tailscale | Sensitive data encrypted; OS unencrypted | Remote homelab / closet Mac Minis |
| **3. Hardware IP-KVM (PiKVM / NanoKVM)** | Manual remote unlock over out-of-band KVM | Full FileVault encryption | Untrusted physical premises |

`[ROOT]`
```bash
# Strategy 1 (planned single reboot bypass) [REBOOT]
sudo fdesetup authrestart

# Strategy 2 (encrypted APFS data volume unlocked over SSH post-boot)
sudo diskutil apfs addVolume disk3 "APFS (Encrypted)" "ServerVault" -passphrase
sudo diskutil apfs unlockVolume "ServerVault"
sudo launchctl kickstart -k system/com.example.postgres
```

> [!CAUTION]
> Never store an encrypted volume passphrase in plaintext inside `/Library/LaunchDaemons/`. Unlock `ServerVault` interactively via SSH after reboot or pull from an external KMS over mTLS.

## Preventing External Thunderbolt and USB4 NVMe Disconnects

`[ROOT]`
```bash
sudo pmset -a disksleep 0 sleep 0 powernap 0
sudo mdutil -i off /Volumes/NVMe-Pool
touch /Volumes/NVMe-Pool/.metadata_never_index
sudo tmutil addexclusion -p /Volumes/NVMe-Pool
```

For enclosures with aggressive controller firmware sleep, run a `LaunchDaemon` (`StartInterval = 240`) touching `/Volumes/NVMe-Pool/.keepalive`. Connect NVMe enclosures directly to rear Thunderbolt ports with certified short (<= 0.8 m) USB4/TB4 cables—avoid cheap RTL9210/JMS583 USB bridges for 24/7 pools.

## Headless Screen Sharing Without Lag

1. Plug in an **HDMI EDID dummy plug** supporting 1920x1080 or 2560x1440 at 60 Hz so WindowServer keeps Metal acceleration active.
2. Connect via SSH tunnel (`ssh -N -L 15900:127.0.0.1:5900 admin@mac-mini.lan`) or Tailscale rather than exposing port `5900` on LAN.
3. Enable **High Performance** mode in Screen Sharing on macOS Sonoma/Sequoia.

## Mounting External Volumes Before User Login

`[ROOT]`
```bash
sudo defaults write /Library/Preferences/SystemConfiguration/autodiskmount AutomountDisksWithoutUserLogin -bool true
```

Bind deterministic mount points via `sudo vifs` (`/etc/fstab`):

```text
UUID=12345678-ABCD-4321-EFGH-0123456789AB /Volumes/NVMe-Pool apfs rw,auto
```

## Auto-Starting User-Session Services Safely

Tools like OrbStack and GUI-session Colima require an active `gui/<uid>` session. When using an unencrypted OS volume in a locked rack, pair auto-login for a non-admin service account with an immediate `LaunchAgent` screen lock (`RunAtLoad=true`):

```text
/System/Library/CoreServices/ScreenSaverEngine.app/Contents/MacOS/ScreenSaverEngine
```

## UPS Graceful Shutdown and Power Draw Profiling

Apple Silicon Mac Minis idle at ~5–7 W. Configure native USB-HID UPS shutdown thresholds (`[ROOT]`):

```bash
sudo pmset -u haltlevel 20
sudo pmset -u haltafter 10
sudo pmset -u haltremain 5
pmset -g batt && pmset -g ups
```
