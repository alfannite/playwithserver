# Linux Base Tips & Tricks

Shared Linux operational shortcuts, `systemd` drop-ins and timers, `sysctl` kernel tuning, LVM/ZFS workflows, SSH multiplexing, container ops, and `rsync`/`tmux` patterns **inherited by all Linux derivatives**.

[← All Tips & Tricks](../README.md) | [Linux Hub](../../linux/README.md) | [Home](../../README.md)

## Derivatives Inheriting From This Guide

- [Debian Family](debian/README.md) (`APT`, `dpkg` -> Ubuntu, Proxmox VE)
- [Red Hat Family](redhat/README.md) (`DNF`, SELinux, `firewalld` -> RHEL, Rocky, AlmaLinux, Fedora)
- [Arch Family](arch/README.md) (`pacman`, `mkinitcpio`, ZRAM -> CachyOS, EndeavourOS)
- [Alpine Linux](alpine/README.md) (`apk`, `musl`, OpenRC, `lbu` — overrides `systemd` & `glibc` assumptions)
- [openSUSE Family](suse/README.md) (`zypper`, `snapper`, Btrfs -> Leap, Tumbleweed, MicroOS)

## Contents

- [systemd Drop-Ins and Timers](#systemd-drop-ins-and-timers)
- [Kernel and Network Tuning via sysctl](#kernel-and-network-tuning-via-sysctl)
- [LVM and ZFS Operational Patterns](#lvm-and-zfs-operational-patterns)
- [SSH Multiplexing and ProxyJump Patterns](#ssh-multiplexing-and-proxyjump-patterns)
- [Docker and Podman Operational Tricks](#docker-and-podman-operational-tricks)
- [Resilient rsync and tmux Workflows](#resilient-rsync-and-tmux-workflows)
- [Shell and Process Shortcuts](#shell-and-process-shortcuts)

## systemd Drop-Ins and Timers

### Safe Service Overrides with Drop-Ins

Never edit packaged unit files in `/usr/lib/systemd/system/`; package updates overwrite them silently. Use drop-ins under `/etc/systemd/system/<unit>.d/override.conf` via `systemctl edit`.

`[ROOT]`
```bash
systemctl edit nginx.service
```

```ini
[Service]
# Clear an existing directive before replacing it (required for ExecStart)
# ExecStart=
# ExecStart=/usr/sbin/nginx -g 'daemon off;'

Restart=on-failure
RestartSec=5s
LimitNOFILE=65536
MemoryHigh=1500M
MemoryMax=2G
CPUQuota=200%
```

Verify effective merged configuration:

`[NON-ROOT]`
```bash
systemctl cat nginx.service
systemctl show nginx.service -p LimitNOFILE,MemoryHigh,MemoryMax,Restart
```

### Replace cron with systemd Timers

`systemd` timers capture stdout/stderr automatically in `journalctl`, prevent overlapping runs natively, support randomized jitter (`RandomizedDelaySec`), and catch up missed runs after downtime (`Persistent=true`).

`[ROOT]`
```bash
cat <<'EOF' > /etc/systemd/system/db-backup.service
[Unit]
Description=Nightly database backup
Wants=network-online.target
After=network-online.target

[Service]
Type=oneshot
User=backup
ExecStart=/usr/local/bin/db-backup.sh
Nice=10
IOSchedulingClass=idle
EOF

cat <<'EOF' > /etc/systemd/system/db-backup.timer
[Unit]
Description=Run nightly database backup

[Timer]
OnCalendar=*-*-* 02:30:00
RandomizedDelaySec=15m
Persistent=true

[Install]
WantedBy=timers.target
EOF

systemctl daemon-reload
systemctl enable --now db-backup.timer
systemctl list-timers --all
```

Test `OnCalendar` expressions before deploying:

`[NON-ROOT]`
```bash
systemd-analyze calendar --iterations=5 "Mon..Fri *-*-* 03:15:00"
```

> [!WARNING]
> Do not enable the `.service` unit of a timer (`systemctl enable db-backup.service`); only enable the `.timer` unit. Also note that `OnCalendar=` uses the system timezone unless `UTC` is appended explicitly.

## Kernel and Network Tuning via sysctl

Apply targeted tuning for reverse proxies, load balancers, and container/K8s nodes in `/etc/sysctl.d/95-network-tuning.conf`:

`[ROOT]`
```bash
cat <<'EOF' > /etc/sysctl.d/95-network-tuning.conf
# BBR + FQ improves throughput over lossy/high-latency links
net.core.default_qdisc = fq
net.ipv4.tcp_congestion_control = bbr

# Expand ephemeral port range for high outbound connection rates
net.ipv4.ip_local_port_range = 10240 65535

# Reuse TIME-WAIT sockets safely for outbound connections
net.ipv4.tcp_tw_reuse = 1

# Raise conntrack table size (requires nf_conntrack module loaded)
net.netfilter.nf_conntrack_max = 262144

# Tune dirty page writeback to prevent I/O stalls on high-RAM hosts
vm.dirty_background_bytes = 67108864
vm.dirty_bytes = 268435456
EOF

sysctl --system
```

Verify conntrack utilization vs. limit:

`[NON-ROOT]`
```bash
sysctl net.netfilter.nf_conntrack_count net.netfilter.nf_conntrack_max
```

> [!WARNING]
> Never set `net.ipv4.tcp_tw_recycle = 1` (removed in Linux 4.12 and broken behind NAT) and avoid setting `vm.swappiness = 0` on kernels >= 3.5, which raises the risk of sudden OOM kills instead of gracefully paging out cold anonymous memory. Use `vm.swappiness = 1` or `10`.

## LVM and ZFS Operational Patterns

### Online LVM Thin Provisioning Auto-Extend

Configure `/etc/lvm/lvm.conf` so thin pools and snapshots automatically expand before hitting 100% exhaustion:

`[ROOT]`
```bash
grep -E 'thin_pool_autoextend|snapshot_autoextend' /etc/lvm/lvm.conf
# Recommended values under activation {}:
# snapshot_autoextend_threshold = 80
# snapshot_autoextend_percent = 20
# thin_pool_autoextend_threshold = 80
# thin_pool_autoextend_percent = 20
```

### ZFS Dataset Tuning for Databases and Containers

`[ROOT]`
```bash
# General-purpose dataset
zfs set compression=lz4 atime=off xattr=sa dnodesize=auto tank/data

# PostgreSQL dataset (8K recordsize aligned to DB page size)
zfs create -o recordsize=8K -o compression=lz4 -o atime=off -o logbias=throughput tank/pgdata

# Cap ZFS ARC memory usage on mixed-workload hosts (e.g., 4 GiB max)
echo "options zfs zfs_arc_max=4294967296" > /etc/modprobe.d/zfs.conf
```

> [!WARNING]
> Changing `zfs_arc_max` in `/etc/modprobe.d/zfs.conf` requires updating the initramfs (`update-initramfs -u` on Debian/Ubuntu or `dracut -f` on RHEL-family) and rebooting, or applying it live via `echo 4294967296 > /sys/module/zfs/parameters/zfs_arc_max`.

## SSH Multiplexing and ProxyJump Patterns

Reuse one authenticated SSH TCP connection across `ssh`, `scp`, `rsync`, and `ansible` without forwarding your agent socket to jump hosts:

`[NON-ROOT]`
```bash
mkdir -p ~/.ssh/cm && chmod 0700 ~/.ssh/cm
```

```sshconfig
# ~/.ssh/config
Host bastion-prod
    HostName 203.0.113.10
    User opsadmin
    IdentityFile ~/.ssh/id_ed25519_prod
    IdentitiesOnly yes

Host 10.20.*.*
    User opsadmin
    ProxyJump bastion-prod
    IdentityFile ~/.ssh/id_ed25519_prod
    IdentitiesOnly yes

Host *
    ControlMaster auto
    ControlPath ~/.ssh/cm/%C
    ControlPersist 10m
    ServerAliveInterval 30
    ServerAliveCountMax 3
```

> [!WARNING]
> Always place `Host *` at the **bottom** of `~/.ssh/config` (OpenSSH uses first-match-wins), and always use `%C` in `ControlPath` so long cloud FQDNs do not exceed the 104–108 byte Unix domain socket path limit. See [SSH Mastery](../../linux/common/ssh-mastery.md) for full details.

## Docker and Podman Operational Tricks

- **Cap Docker JSON log files immediately** in `/etc/docker/daemon.json` (`"max-size": "25m"`, `"max-file": "5"`, `"compress": "true"`) or truncate runaway logs live with `sudo truncate -s 0 "$(docker inspect --format='{{.LogPath}}' <name>)"`.
- **Bind internal ports to loopback** (`127.0.0.1:8080:8080`) so Docker's `PREROUTING` NAT rules never bypass `ufw` or expose internal DBs to the LAN.
- **Avoid blind `docker system prune --volumes`**: it deletes volumes attached to **currently stopped** containers. Prefer `--filter "until=168h"`.
- See [Containers Ops](../../linux/common/containers-ops.md) for rootless Podman Quadlets and Compose healthchecks.

## Resilient rsync and tmux Workflows

### Fast LAN Sync Over SSH

For trusted LAN transfers where SSH encryption is the CPU bottleneck, use `aes128-gcm@openssh.com` and disable `rsync` compression (`-z`):

`[NON-ROOT]`
```bash
rsync -aHAX --numeric-ids --info=progress2 \
  -e "ssh -T -c aes128-gcm@openssh.com -o Compression=no" \
  /srv/backups/ ops@10.10.10.20:/srv/backups/
```

### Safe Live Editing in tmux Across Multiple Hosts

Configure `~/.tmux.conf` with a prominent `SYNC ON` banner before toggling `synchronize-panes`:

`[NON-ROOT]`
```tmux
set -g history-limit 50000
set -g mouse on
set -g base-index 1
setw -g pane-base-index 1
set -g renumber-windows on
set -g status-right '#{?pane_synchronized,#[bg=red fg=white bold] SYNC ON ,} %Y-%m-%d %H:%M UTC'
bind S setw synchronize-panes
```

## Shell and Process Shortcuts

### Run One-Off Background Jobs Under systemd

`[ROOT]`
```bash
systemd-run --unit=rebalance-job --description="One-off data sync" \
  -p MemoryMax=2G -p CPUQuota=100% \
  /usr/bin/rsync -aHAX /srv/src/ /srv/dst/

systemctl status rebalance-job
journalctl -u rebalance-job -f
```

### Zero-Noise Config Viewing and Fast Process Inspection

`[NON-ROOT]` / `[ROOT]`
```bash
# Strip blank lines and comments from any config file
grep -Ev '^\s*(#|$)' /etc/ssh/sshd_config

# Show open files and sockets of a running PID
ls -l /proc/<PID>/fd

# Inspect live environment variables of a running daemon [ROOT]
tr '\0' '\n' < /proc/<PID>/environ

# Find the largest 15 files on / without crossing mounts [ROOT]
find / -xdev -type f -printf '%s %p\n' 2>/dev/null | sort -rn | head -n 15 | numfmt --to=iec-i
```
