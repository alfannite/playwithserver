# Linux Administration Hub

Cross-distro reference hub and inheritance guide covering Linux Base (`common`: systemd, SSH, containers, networking, remote mesh), Debian & derivatives (Ubuntu, Proxmox VE), Red Hat & derivatives (RHEL, Rocky, AlmaLinux, Fedora), Arch & derivatives (CachyOS, EndeavourOS), Alpine, and openSUSE (Leap, Tumbleweed, MicroOS).

[← Home](../README.md) | [Linux Tips & Tricks](../tips-tricks/linux/README.md) | [Linux Images (ISO & Cloud)](../images/linux/README.md)

## Inheritance Hierarchy

```mermaid
flowchart TD
    Base["common/ (systemd, sysctl, SSH, containers, mesh, LVM/ZFS)"]
    Base --> Deb["debian/ (APT, dpkg, AppArmor, ufw)"]
    Base --> RH["redhat/ (DNF, SELinux, firewalld, tuned)"]
    Base --> Arch["arch/ (pacman, mkinitcpio, nftables)"]
    Base --> Alp["alpine/ (OpenRC, apk, musl, lbu)"]
    Base --> SUSE["suse/ (zypper, snapper, Btrfs)"]
```

## Variant Guides

| Variant | Target Distributions | Bootstrap | Tools | Hardening | Troubleshooting | Tips & Images |
| --- | --- | --- | --- | --- | --- | --- |
| `common` | Any modern Linux | [01 Bootstrap](common/01-bootstrap.md) | [02 Tools](common/02-tools.md) | [03 Hardening](common/03-hardening.md) | [04 Troubleshooting](common/04-troubleshooting.md) | [Tips](../tips-tricks/linux/README.md) · [Images](../images/linux/README.md) |
| `debian` | Debian, Ubuntu, Proxmox VE | [01 Bootstrap](debian/01-bootstrap.md) | [02 Tools](debian/02-tools.md) | [03 Hardening](debian/03-hardening.md) | [04 Troubleshooting](debian/04-troubleshooting.md) | [Tips](../tips-tricks/linux/debian/README.md) · [Images](../images/linux/debian/README.md) |
| `redhat` | RHEL, Rocky, Alma, Fedora | [01 Bootstrap](redhat/01-bootstrap.md) | [02 Tools](redhat/02-tools.md) | [03 Hardening](redhat/03-hardening.md) | [04 Troubleshooting](redhat/04-troubleshooting.md) | [Tips](../tips-tricks/linux/redhat/README.md) · [Images](../images/linux/redhat/README.md) |
| `arch` | Arch, CachyOS, EndeavourOS | [01 Bootstrap](arch/01-bootstrap.md) | [02 Tools](arch/02-tools.md) | [03 Hardening](arch/03-hardening.md) | [04 Troubleshooting](arch/04-troubleshooting.md) | [Tips](../tips-tricks/linux/arch/README.md) · [Images](../images/linux/arch/README.md) |
| `alpine` | Alpine VMs, routers, OCI | [01 Bootstrap](alpine/01-bootstrap.md) | [02 Tools](alpine/02-tools.md) | [03 Hardening](alpine/03-hardening.md) | [04 Troubleshooting](alpine/04-troubleshooting.md) | [Tips](../tips-tricks/linux/alpine/README.md) · [Images](../images/linux/alpine/README.md) |
| `suse` | Leap, Tumbleweed, MicroOS | [01 Bootstrap](suse/01-bootstrap.md) | [02 Tools](suse/02-tools.md) | [03 Hardening](suse/03-hardening.md) | [04 Troubleshooting](suse/04-troubleshooting.md) | [Tips](../tips-tricks/linux/suse/README.md) · [Images](../images/linux/suse/README.md) |

## Core Linux Cross-Distro Topic Modules (`common/`)

- [SSH Mastery](common/ssh-mastery.md) — Ed25519/FIDO2 keys, `ProxyJump`, `ControlMaster`, tunneling, and non-lockout `sshd` hardening
- [Networking Toolkit](common/networking-toolkit.md) — `iperf3`, `mtr`, `nmap`, `tcpdump`, `dig`/`doggo`, `curl` timing, and `openssl` TLS inspection
- [Containers Ops](common/containers-ops.md) — Production Docker Engine & rootless Podman Quadlets, log rotation, safe pruning, and Compose healthchecks
- [Remote Access Mesh](common/remote-access-mesh.md) — Tailscale, raw WireGuard (`wg0`), Cloudflare Tunnel (`cloudflared`), and ZeroTier

## Cross-Distro Package Manager Translation

| Task | Debian (`apt`) | Red Hat (`dnf`) | Arch (`pacman`) | Alpine (`apk`) | openSUSE (`zypper`) |
| --- | --- | --- | --- | --- | --- |
| Refresh metadata | `apt update` | `dnf makecache` | `pacman -Sy` | `apk update` | `zypper ref` |
| Full upgrade | `apt full-upgrade` | `dnf upgrade` | `pacman -Syu` | `apk upgrade -U` | `zypper dup` / `up` |
| Install pkg | `apt install <p>` | `dnf install <p>` | `pacman -S <p>` | `apk add <p>` | `zypper in <p>` |
| Remove + deps | `apt purge <p>` | `dnf remove <p>` | `pacman -Rns <p>` | `apk del <p>` | `zypper rm -u <p>` |
| Search pkg | `apt search <q>` | `dnf search <q>` | `pacman -Ss <q>` | `apk search <q>` | `zypper se <q>` |
| Owning pkg | `dpkg -S <file>` | `rpm -qf <file>` | `pacman -Qo <f>` | `apk info -W <f>` | `rpm -qf <file>` |
| Provides bin | `apt-file search` | `dnf provides` | `pacman -F <bin>` | `apk search cmd:` | `zypper se --provides` |
| List pkg files | `dpkg -L <p>` | `rpm -ql <p>` | `pacman -Ql <p>` | `apk info -L <p>` | `rpm -ql <p>` |
| Clean cache | `apt clean` | `dnf clean all` | `paccache -r` | `apk cache clean` | `zypper clean -a` |
| Lock version | `apt-mark hold` | `dnf versionlock` | `IgnorePkg` | `apk add p=ver` | `zypper al <p>` |

> [!WARNING]
> Never run `pacman -Sy <pkg>` (partial upgrade) on Arch-family systems; updating the sync database without upgrading the system causes shared library mismatches and can break `pacman` or `glibc`. Always use `pacman -Syu <pkg>`.

## Init, Firewall, Networking, and MAC Comparison

| Subsystem | Debian / Ubuntu | Red Hat / Fedora | Arch | Alpine | openSUSE |
| --- | --- | --- | --- | --- | --- |
| Init | `systemd` | `systemd` | `systemd` | `OpenRC` | `systemd` |
| Firewall | `ufw` / `nft` | `firewalld` | `nft` / `ufw` | `nft` / `awall` | `firewalld` |
| Network | `netplan` / `ifupdown2` | `NetworkManager` | `systemd-networkd` | `ifupdown-ng` | `NM` / `wicked` |
| MAC | AppArmor | SELinux | Optional | None (seccomp) | AppArmor / SELinux |
| Time sync | `chrony` / `timesyncd` | `chrony` | `timesyncd` / `chrony` | `chrony` | `chrony` |
| Auto-patch | `unattended-upgrades` | `dnf-automatic` | Manual | Image rebuild | `transactional-update` |

## Related Scripts

- [scripts/linux/rocky-k8s-template.sh](../scripts/linux/rocky-k8s-template.sh) — Prepare Rocky/Alma 9 VMs for Kubernetes/K3s
- [scripts/linux/debian-base-bootstrap.sh](../scripts/linux/debian-base-bootstrap.sh) — Standard Debian/Ubuntu server baseline
- [scripts/linux/linux-sysprep-template.sh](../scripts/linux/linux-sysprep-template.sh) — Reset `machine-id`, SSH host keys, and cloud-init before VM cloning
- [scripts/linux/firewalld-k8s-ports.sh](../scripts/linux/firewalld-k8s-ports.sh) — Configure `firewalld` for control-plane or worker nodes
