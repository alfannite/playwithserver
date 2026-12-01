# Debian & Derivatives (Debian, Ubuntu, Proxmox VE)

> **Inherits from:** [Linux Common](../common/README.md)  
> **Derivatives Covered:** Debian 12/13 · Ubuntu Server 22.04/24.04/26.04 · Proxmox VE 8

Operations runbooks for the Debian family covering APT/dpkg, backports, Netplan, Proxmox `ifupdown2`, `ufw` + Docker safety, and AppArmor.

[← Linux Hub](../README.md) | [Debian Tips & Tricks](../../tips-tricks/linux/debian/README.md) | [Debian Images](../../images/linux/debian/README.md) | [Home](../../README.md)

## Runbooks & Derivative Links

| Guide | Scope |
| --- | --- |
| [01-bootstrap.md](01-bootstrap.md) | Debian backports, Proxmox `pve-no-subscription`, `chrony`, Netplan/`ifupdown2`, `unattended-upgrades` |
| [02-tools.md](02-tools.md) | `apt`/`apt-mark`, `nala`, `dpkg`/`apt-file`, `ufw`, `ifupdown2`, `needrestart`, `apparmor-utils` |
| [03-hardening.md](03-hardening.md) | `ufw` + `DOCKER-USER` anti-bypass, AppArmor local rules, Proxmox `pveproxy`/`pve-firewall`, APT `Signed-By` |
| [04-troubleshooting.md](04-troubleshooting.md) | APT/DPKG lock & `/boot` recovery, Netplan/bridge debug, UFW/AppArmor drops, Proxmox `pvecm`/`qm unlock` |
| **Tips & Tricks (Inherited)** | [Debian Base](../../tips-tricks/linux/debian/README.md) → [Ubuntu](../../tips-tricks/linux/debian/ubuntu.md) · [Proxmox VE](../../tips-tricks/linux/debian/proxmox.md) |
| **Images (ISO & Cloud)** | [Debian](../../images/linux/debian/README.md) → [Ubuntu](../../images/linux/debian/ubuntu.md) · [Proxmox VE](../../images/linux/debian/proxmox.md) · [Kali](../../images/linux/debian/kali.md) |
