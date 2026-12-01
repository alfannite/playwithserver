# Linux Common (Base Layer)

> **Inherited by:** [Debian](../debian/README.md) | [Red Hat](../redhat/README.md) | [Arch](../arch/README.md) | [Alpine](../alpine/README.md) | [openSUSE](../suse/README.md) | [WSL2](../../windows/wsl2/README.md) | [Termux](../../android/termux-linux/README.md)

Cross-distro Linux foundation covering `systemd`, `journalctl`, `chrony`, `sysctl`, LVM/ZFS, SSH mastery, networking diagnostics, container ops, and remote access overlays.

[← Linux Hub](../README.md) | [Linux Tips & Tricks](../../tips-tricks/linux/README.md) | [Linux Images](../../images/linux/README.md) | [Home](../../README.md)

## Runbooks & Topic Modules

| Guide | Scope |
| --- | --- |
| [01-bootstrap.md](01-bootstrap.md) | Hostname/UTC/locale, persistent `journald`, `chrony`, UUID `/etc/fstab`, baseline `sysctl`, admin user |
| [02-tools.md](02-tools.md) | `systemctl`, `journalctl`, `ip`/`ss`, `resolvectl`, `tcpdump`, `lsblk`, `lvm2`, `zfs`, `rsync`, `tmux`, `btop`, `ncdu` |
| [03-hardening.md](03-hardening.md) | OpenSSH drop-in hardening, `sysctl` security baseline, `systemd` sandboxing, mount flags, `sudoers.d` |
| [04-troubleshooting.md](04-troubleshooting.md) | Boot/unit failures, network/DNS diagnostics, disk/inode/`lsof +L1`, USE method & OOM triage |
| [ssh-mastery.md](ssh-mastery.md) | Ed25519/FIDO2 keys, `ProxyJump`, `ControlMaster`, tunneling `-L`/`-R`/`-D`, `sshd` hardening |
| [networking-toolkit.md](networking-toolkit.md) | `iperf3`, `mtr`, `nmap`, `tcpdump`, `dig`/`doggo`, `curl` timing, `openssl s_client` |
| [containers-ops.md](containers-ops.md) | Docker Engine vs Podman Quadlets, `daemon.json` log rotation, safe pruning, Compose healthchecks |
| [remote-access-mesh.md](remote-access-mesh.md) | Tailscale, Raw WireGuard (`wg0`), Cloudflare Tunnel (`cloudflared`), ZeroTier |
