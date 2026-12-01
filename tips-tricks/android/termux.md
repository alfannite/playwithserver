# Termux Pocket Linux Tips & Tricks

> **Inherits from:** [Android Base Tips & Tricks](README.md) + [Linux Base Tips & Tricks](../linux/README.md)

Building self-healing `runit` daemons under `termux-services`, exposing SSH and web apps behind CGNAT via `cloudflared`, choosing between native Termux / `proot-distro` / rooted `chroot`, fixing hardcoded shebangs, and automating battery thermal alerts.

[← Android Tips & Tricks](README.md) | [Termux Hub](../../android/termux-linux/README.md) | [Home](../../README.md)

## Contents

- [Create Custom runit Services Under termux-services](#create-custom-runit-services-under-termux-services)
- [Expose SSH and HTTP Behind CGNAT via cloudflared](#expose-ssh-and-http-behind-cgnat-via-cloudflared)
- [Termux Native vs proot-distro vs Rooted chroot](#termux-native-vs-proot-distro-vs-rooted-chroot)
- [Optimize proot-distro Storage and Fix Shebangs](#optimize-proot-distro-storage-and-fix-shebangs)
- [Battery Temperature Watchdog via Cron](#battery-temperature-watchdog-via-cron)

## Create Custom runit Services Under termux-services

`[NON-ROOT]` (Termux shell)
```bash
SVC_DIR="$PREFIX/var/service/cloudflared"
mkdir -p "$SVC_DIR/log"

cat > "$SVC_DIR/run" <<'EOF'
#!/data/data/com.termux/files/usr/bin/sh
exec 2>&1
exec cloudflared tunnel \
  --no-autoupdate \
  --protocol http2 \
  --config "$HOME/.cloudflared/config.yml" \
  run pocket-node-01
EOF

cat > "$SVC_DIR/log/run" <<'EOF'
#!/data/data/com.termux/files/usr/bin/sh
LOG_DIR="$PREFIX/var/log/sv/cloudflared"
mkdir -p "$LOG_DIR"
exec svlogd -tt "$LOG_DIR"
EOF

chmod 700 "$SVC_DIR/run" "$SVC_DIR/log/run"
sv-enable cloudflared
sv status cloudflared
```

Never background processes with `&` inside a `runit` `run` script; `runsv` expects foreground `exec`.

## Expose SSH and HTTP Behind CGNAT via cloudflared

`[NON-ROOT]` (`~/.cloudflared/config.yml` on Android node)
```yaml
tunnel: <YOUR-TUNNEL-UUID>
credentials-file: /data/data/com.termux/files/home/.cloudflared/<YOUR-TUNNEL-UUID>.json

ingress:
  - hostname: ssh-node01.example.com
    service: ssh://127.0.0.1:8022
  - hostname: app-node01.example.com
    service: http://127.0.0.1:8080
  - service: http_status:404
```

Workstation `~/.ssh/config`:

```sshconfig
Host pocket-node-01
    HostName ssh-node01.example.com
    User termux
    IdentityFile ~/.ssh/id_ed25519_termux
    ProxyCommand cloudflared access ssh --hostname %h
    ServerAliveInterval 30
    ServerAliveCountMax 3
```

## Termux Native vs proot-distro vs Rooted chroot

| Capability | Native Termux (`pkg`) | `proot-distro` (Non-Root) | Rooted `chroot` |
| --- | --- | --- | --- |
| Root Required | No | No | Yes (`[ROOT]`) |
| C Library | Android Bionic | Standard `glibc` / `musl` | Standard `glibc` / `musl` |
| Syscall Speed | Native | 10%–40% `ptrace` overhead | Native |
| Ports `< 1024` | No (`>= 1024`) | No (emulated UID 0 only) | Yes |
| `systemd` / `dockerd` | No | No | `dockerd` only on custom kernel |

> [!WARNING]
> Inside `proot-distro`, `whoami` prints `root`, tricking installers into attempting `mount`, `setcap`, or binding port `80`. The Android kernel still treats the process as an unprivileged app UID.

## Optimize proot-distro Storage and Fix Shebangs

Keep databases and Git repos inside Termux's internal storage (`$HOME`), never `/sdcard` FUSE (which breaks `flock`, Unix sockets, and symlinks). Bind `/sdcard` strictly for media/backups:

`[NON-ROOT]`
```bash
proot-distro login debian --isolated --shared-tmp --user ops --bind /sdcard/Backups:/mnt/backups
```

For scripts using `/bin/sh` or `/usr/bin/env` outside Git repos, rewrite shebangs with `termux-fix-shebang`; inside Git working trees, rely on `termux-exec` (`LD_PRELOAD`) so `git status` stays clean.

## Battery Temperature Watchdog via Cron

`[NON-ROOT]`
```bash
mkdir -p ~/bin
cat > ~/bin/check-thermal.sh <<'EOF'
#!/data/data/com.termux/files/usr/bin/sh
TEMP=$(timeout 5 termux-battery-status 2>/dev/null | jq -r '.temperature // 0 | floor')
if [ "$TEMP" -ge 42 ]; then
  termux-notification \
    --id thermal-warn \
    --priority high \
    --title "Termux Server Thermal Alert" \
    --content "Battery temperature reached ${TEMP}C at $(date '+%H:%M')"
fi
EOF
chmod 700 ~/bin/check-thermal.sh
(crontab -l 2>/dev/null; echo "*/10 * * * * $HOME/bin/check-thermal.sh") | crontab -
sv-enable crond
```
