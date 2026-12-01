# Root & Shizuku Ops Tips & Tricks

> **Inherits from:** [Android Base Tips & Tricks](README.md)

ACC true battery idle bypass tuning for 24/7 phone servers, retaining root across seamless A/B OTAs, automating `uid=2000` commands on-device with `rish`, AFWall+ rules for pocket servers, `/data/adb/service.d/` safety, and live PCAPdroid-to-Wireshark USB streaming.

[← Android Tips & Tricks](README.md) | [Root & Shizuku Hub](../../android/root-shizuku-ops/README.md) | [Home](../../README.md)

## Contents

- [Verify True Battery Idle Bypass Mode in ACC](#verify-true-battery-idle-bypass-mode-in-acc)
- [Preserve Root Across Seamless A/B OTA Updates](#preserve-root-across-seamless-ab-ota-updates)
- [Automate On-Device Admin Tasks with rish](#automate-on-device-admin-tasks-with-rish)
- [AFWall+ Custom Script for Pocket Linux Servers](#afwall-custom-script-for-pocket-linux-servers)
- [Use Boot-Stage Scripts Safely in /data/adb](#use-boot-stage-scripts-safely-in-dataadb)
- [Stream PCAPdroid Live to Host Wireshark Over USB](#stream-pcapdroid-live-to-host-wireshark-over-usb)

## Verify True Battery Idle Bypass Mode in ACC

`[ROOT]`
```bash
acc -t
acc -s s="battery/input_suspend 0 0"
acc -s pc=60 rc=50 mv=3920 ct=40 rt=35 prioritize_batt_idle_mode=true
acc -i | grep -iE 'STATUS|CAPACITY|CURRENT_NOW|VOLTAGE_NOW|TEMP|POWER_NOW'
```

When true bypass is active, `CURRENT_NOW` hovers near `0` (`-15 mA` to `+15 mA`) under CPU load while USB powers the motherboard directly.

## Preserve Root Across Seamless A/B OTA Updates

1. Download and install the OTA in Android Settings — **do not tap Restart now**.
2. Open **Magisk Manager -> Install -> Install to Inactive Slot (After OTA)** (or KernelSU equivalent).
3. Tap **Reboot** inside Magisk/KernelSU once patching finishes.

> [!WARNING]
> Never use **Install to Inactive Slot** if `/system`, `/vendor`, or `/product` were modified directly or if running a mismatched custom kernel; systemless modules in `/data/adb/modules` are safe.

## Automate On-Device Admin Tasks with rish

Re-apply Phantom Process Killer bypass + Doze whitelist directly from Termux (`[NON-ROOT]`):

```bash
rish -c '
  /system/bin/device_config set_sync_disabled_for_tests persistent
  /system/bin/device_config put activity_manager max_phantom_processes 2147483647
  settings put global settings_enable_monitor_phantom_procs false
  dumpsys deviceidle whitelist +com.termux
  dumpsys deviceidle whitelist +com.termux.boot
'
```

## AFWall+ Custom Script for Pocket Linux Servers

In **AFWall+ Whitelist mode**, always check `[0] (root)`, `(kernel)`, and `Termux` (plus VPN apps), and add inbound SSH + DoT rules (`[ROOT]`):

```sh
IPTABLES=/system/bin/iptables
IP6TABLES=/system/bin/ip6tables

$IPTABLES -I INPUT 1 -m conntrack --ctstate ESTABLISHED,RELATED -j ACCEPT
$IP6TABLES -I INPUT 1 -m conntrack --ctstate ESTABLISHED,RELATED -j ACCEPT
$IPTABLES -I INPUT 2 -s 192.168.1.0/24 -p tcp --dport 8022 -j ACCEPT
$IPTABLES -I afwall-wifi 1 -p tcp --dport 853 -j ACCEPT
$IP6TABLES -I afwall-wifi 1 -p tcp --dport 853 -j ACCEPT
```

## Use Boot-Stage Scripts Safely in /data/adb

Place operational scripts in `/data/adb/service.d/` (asynchronous `late_start`), **not** `/data/adb/post-fs-data.d/` (synchronous boot-blocking):

`[ROOT]`
```bash
cat > /data/adb/service.d/99-server-tuning.sh <<'EOF'
#!/system/bin/sh
until [ "$(getprop sys.boot_completed)" = "1" ]; do
  sleep 2
done
iw dev wlan0 set power_save off 2>/dev/null || true
EOF
chmod 700 /data/adb/service.d/99-server-tuning.sh
```

## Stream PCAPdroid Live to Host Wireshark Over USB

`[NON-ROOT]` (Host workstation)
```bash
# In PCAPdroid: Traffic dump -> HTTP server (8080) -> Start
adb forward tcp:8080 tcp:8080
curl -fsS http://127.0.0.1:8080 | wireshark -k -i -
```
