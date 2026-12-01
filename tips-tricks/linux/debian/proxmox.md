# Proxmox VE Tips & Tricks

> **Inherits from:** [Linux Base Tips & Tricks](../README.md) → [Debian Base Tips & Tricks](README.md)

Proxmox VE hypervisor networking (`ifupdown2` LACP bonds + VLAN-aware bridges), single-node SSD wear reduction, guest TRIM optimization, and template management tips.

[← Debian Tips & Tricks](README.md) | [Proxmox Images](../../../images/linux/debian/proxmox.md) | [Home](../../../README.md)

## Contents

- [Bonded LACP Trunk + VLAN-Aware Bridge (ifupdown2)](#bonded-lacp-trunk--vlan-aware-bridge-ifupdown2)
- [Reduce SSD Wear on Standalone Single-Node Hosts](#reduce-ssd-wear-on-standalone-single-node-hosts)
- [Enable Periodic TRIM for Guest Thin Storage](#enable-periodic-trim-for-guest-thin-storage)

## Bonded LACP Trunk + VLAN-Aware Bridge (ifupdown2)

Combine two NICs into an 802.3ad (`LACP`) bond carrying a management VLAN (`vmbr0.10`) while allowing guest VMs to tag arbitrary VLAN IDs without creating separate host bridges per VLAN:

`[ROOT]`
```text
# /etc/network/interfaces
auto eno1
iface eno1 inet manual

auto eno2
iface eno2 inet manual

auto bond0
iface bond0 inet manual
    bond-slaves eno1 eno2
    bond-miimon 100
    bond-mode 802.3ad
    bond-xmit-hash-policy layer3+4

auto vmbr0
iface vmbr0 inet manual
    bridge-ports bond0
    bridge-stp off
    bridge-fd 0
    bridge-vlan-aware yes
    bridge-vids 2-4094

auto vmbr0.10
iface vmbr0.10 inet static
    address 10.10.10.5/24
    gateway 10.10.10.1
```

Dry-run and apply live without dropping unrelated interfaces:

`[ROOT]`
```bash
ifreload -a -n -v
ifreload -a
```

> [!WARNING]
> Changing the management IP from `vmbr0` to `vmbr0.10` requires the upstream switch port to deliver VLAN 10 tagged (trunk mode) rather than untagged (access mode). Always have out-of-band IPMI/iDRAC/iLO console access ready before running `ifreload -a` on a hypervisor trunk change.

## Reduce SSD Wear on Standalone Single-Node Hosts

Proxmox cluster services (`pve-ha-lrm`, `pve-ha-crm`, `corosync`) write telemetry to `/var/lib/rrdcached` and `/etc/pve` continuously. On single-node standalone hosts (not part of a cluster), disabling HA daemons eliminates unnecessary write amplification:

`[ROOT]`
```bash
# Standalone single-node Proxmox hosts ONLY (do not run on clustered nodes)
systemctl disable --now pve-ha-lrm pve-ha-crm corosync
```

> [!CAUTION]
> Never disable `corosync` on a multi-node Proxmox cluster, even temporarily for maintenance; losing quorum puts `/etc/pve` (`pmxcfs`) into read-only mode across the cluster and blocks VM starts and config edits.

## Enable Periodic TRIM for Guest Thin Storage

Verify periodic `fstrim` is active for SSD/NVMe thin storage and pair it with `discard=on,iothread=1` on VM `scsi0` disks:

`[ROOT]`
```bash
systemctl enable --now fstrim.timer
systemctl status fstrim.timer --no-pager
```
