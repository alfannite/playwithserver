# ADB & Fastboot Tips & Tricks

> **Inherits from:** [Android Base Tips & Tricks](README.md)

Reversible user-0 bloatware removal, Fastboot A/B slot RAM-only testing & bootloop recovery, `vbmeta` caveats, APK extraction, USB SSH over `adb forward`, and Chrome DevTools inspection via abstract Unix sockets.

[← Android Tips & Tricks](README.md) | [ADB Hub](../../android/adb-fastboot/README.md) | [Home](../../README.md)

## Contents

- [Safe User-0 Debloat and Rollback Workflow](#safe-user-0-debloat-and-rollback-workflow)
- [Fastboot A/B Slot Safety Patterns](#fastboot-ab-slot-safety-patterns)
- [SSH and Localhost Port Bridging via ADB](#ssh-and-localhost-port-bridging-via-adb)
- [Inspect Chrome and WebView via Abstract Unix Sockets](#inspect-chrome-and-webview-via-abstract-unix-sockets)
- [Fast APK Extraction and Input Automation](#fast-apk-extraction-and-input-automation)

## Safe User-0 Debloat and Rollback Workflow

`[NON-ROOT]`
```bash
# 1. Snapshot package states before making changes
adb shell pm list packages -e | sed 's/^package://' | sort > enabled-before.txt
adb shell pm list packages -d | sed 's/^package://' | sort > disabled-before.txt

# 2. Freeze first (reversible), uninstall for user 0 only after reboot verification
adb shell pm disable-user --user 0 com.facebook.appmanager
adb shell pm uninstall -k --user 0 com.facebook.appmanager

# 3. Instant rollback without APK files
adb shell pm enable com.facebook.appmanager
adb shell cmd package install-existing com.facebook.appmanager
comm -23 enabled-before.txt <(adb shell pm list packages -e | sed 's/^package://' | sort)
```

> [!WARNING]
> Before removing any unfamiliar OEM package, inspect `adb shell dumpsys package <pkg> | grep -E 'Provider|Service|required'` to confirm `com.android.systemui` or IMS/telephony does not depend on it.

## Fastboot A/B Slot Safety Patterns

Always test patched boot images in RAM first (`fastboot boot`) before flashing persistently, and keep the alternate A/B slot intact as fallback:

`[NON-ROOT]` `[REBOOT]`
```bash
fastboot getvar current-slot
fastboot boot ./patched_init_boot.img

# Inspect slot health and flip slot on bootloop [DESTRUCTIVE]
fastboot getvar all 2>&1 | grep -E 'current-slot|slot-successful|slot-unbootable|slot-retry-count'
fastboot --set-active=b
fastboot reboot
```

> [!CAUTION]
> Changing `vbmeta` verification flags (`fastboot --disable-verity --disable-verification flash vbmeta`) on Android 12+ Qualcomm/MediaTek devices can refuse booting existing encrypted userdata without a factory wipe (`fastboot -w`). Verify device-tree guidance first.

## SSH and Localhost Port Bridging via ADB

Access Termux SSH at full USB speed even in Airplane Mode (`[NON-ROOT]`):

```bash
adb forward tcp:8022 tcp:8022
ssh -i ~/.ssh/id_ed25519_termux -p 8022 termux@127.0.0.1
rsync -avh -e "ssh -i ~/.ssh/id_ed25519_termux -p 8022" ./deploy/ termux@127.0.0.1:~/deploy/
```

## Inspect Chrome and WebView via Abstract Unix Sockets

`[NON-ROOT]`
```bash
adb shell cat /proc/net/unix | grep -E 'devtools|localabstract'
adb forward tcp:9222 localabstract:chrome_devtools_remote
curl -s http://127.0.0.1:9222/json/list | jq '.[] | {title, url}'
```

## Fast APK Extraction and Input Automation

`[NON-ROOT]`
```bash
# Pull all split APKs for an installed package
PKG="com.termux"
mkdir -p "./apk-${PKG}"
for p in $(adb shell pm path "$PKG" | tr -d '\r' | sed 's/^package://'); do
  adb pull "$p" "./apk-${PKG}/"
done

# Wake screen and swipe away non-PIN lockscreen
adb shell input keyevent 224
adb shell input swipe 500 1800 500 600 200
```
