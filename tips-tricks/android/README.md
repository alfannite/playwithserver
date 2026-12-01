# Android Base Tips & Tricks

Shared Android administration tips: multi-device ADB targeting (`ANDROID_SERIAL`), headless `scrcpy` server mode, `dumpsys` battery/thermal polling, working around Android's single-`VpnService` limit, and cellular CGNAT/IPv6 464XLAT tuning **inherited across all Android workflows**.

[← All Tips & Tricks](../README.md) | [Android Hub](../../android/README.md) | [Home](../../README.md)

## Derivatives Inheriting From This Guide

- [ADB & Fastboot](adb-fastboot.md) (User-0 debloat snapshot/rollback, fastboot A/B slot safety, `vbmeta`, `adb forward`/`reverse`, Chrome DevTools abstract socket)
- [Termux Pocket Linux](termux.md) *(inherits Android Base + [Linux Base](../linux/README.md): custom `runit` services, `cloudflared` CGNAT SSH, `proot-distro` vs `chroot`, thermal cron)*
- [Root & Shizuku Ops](root-shizuku.md) (ACC true idle bypass, A/B OTA root retention, `rish` scripts, AFWall+, `/data/adb/service.d/`, PCAPdroid live Wireshark stream)

## Contents

- [Multi-Device Targeting and Fleet One-Liners](#multi-device-targeting-and-fleet-one-liners)
- [Headless scrcpy and Broken-Screen OTG Control](#headless-scrcpy-and-broken-screen-otg-control)
- [Hardware Telemetry Extraction via dumpsys](#hardware-telemetry-extraction-via-dumpsys)
- [Work Around Android Single-VPN-Slot Constraint](#work-around-android-single-vpn-slot-constraint)
- [Navigate Mobile Carrier CGNAT and IPv6 464XLAT](#navigate-mobile-carrier-cgnat-and-ipv6-464xlat)

## Multi-Device Targeting and Fleet One-Liners

Export `ANDROID_SERIAL` to avoid repeating `-s <serial>`, or audit every attached device concurrently (`[NON-ROOT]`):

```bash
export ANDROID_SERIAL="192.168.1.42:5555"
adb shell uname -a

adb devices | awk 'NR>1 && $2=="device" {print $1}' | \
  xargs -I{} -P4 sh -c 'echo "=== {} ===" && adb -s {} shell "getprop ro.product.model; dumpsys battery | grep -E \"level|temperature\""'
```

## Headless scrcpy and Broken-Screen OTG Control

Run `scrcpy` with the physical OLED/LCD panel turned off to prevent burn-in and cut power draw by 50–70% (`[NON-ROOT]`):

```bash
scrcpy --turn-screen-off --stay-awake --no-audio --max-size=1024 --video-bit-rate=2M --max-fps=15 --window-title="android-node-01"

# Broken digitizer / USB debugging disabled recovery via physical USB HID (AOAv2):
scrcpy --otg --keyboard=uhid --mouse=uhid
```

Key shortcuts (`MOD` = `Left Alt` or `Left Super`): `MOD + o` (screen off), `MOD + Shift + o` (screen on), `MOD + h`/`b` (Home/Back), `MOD + p` (power).

## Hardware Telemetry Extraction via dumpsys

`[NON-ROOT]`
```bash
adb shell '
  dumpsys battery | grep -E "AC powered|USB powered|status:|level:|voltage:|temperature:"
  dumpsys thermalservice | grep -E "Current status:|Temperature\{|mValue" | head -n 15
  cat /proc/loadavg && free -m
'
```

(`temperature` is reported in tenths of °C: `345` = `34.5 °C`; `voltage` is in mV.)

## Work Around Android Single-VPN-Slot Constraint

Android allows only **one active `VpnService` (`tun0`) per user profile**:

| Goal | Non-Root Solution | Rooted Solution (`[ROOT]`) |
| --- | --- | --- |
| VPN + DNS filtering | Tailscale/WireGuard + Android Private DNS (DoT) | Same, or AFWall+ + WG kernel module |
| VPN + Packet capture | Not simultaneous non-root | Tailscale/WG + PCAPdroid Root Capture |
| VPN + Per-app firewall | Use VPN app's include/exclude list | AFWall+ (`iptables`/`ip6tables`) + VPN |
| Two tunnels | Separate Android Work Profile (Island/Shelter) | WG kernel module + secondary VPN |

## Navigate Mobile Carrier CGNAT and IPv6 464XLAT

Modern LTE/5G networks use IPv6-only PDP contexts + 464XLAT (`v4-rmnet*`) + carrier CGNAT:
1. **No inbound port forwarding:** Use outbound overlays (Tailscale, WireGuard with `PersistentKeepalive = 25`, or `cloudflared --protocol http2`).
2. **MTU blackholes:** Set `MTU = 1280` in WireGuard `[Interface]` if SSH/TLS hangs after initial handshake.
3. **Test dual-stack explicitly:** Compare `curl -4` (464XLAT path) vs `curl -6` (native IPv6 path).
