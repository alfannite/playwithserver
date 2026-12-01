# Ubuntu Server Tips & Tricks

> **Inherits from:** [Linux Base Tips & Tricks](../README.md) → [Debian Base Tips & Tricks](README.md)

Ubuntu-specific workflows for Netplan VLAN sub-interfaces, `needrestart` automation exclusions, phased APT updates, and disabling cloud-init network overwrites.

[← Debian Tips & Tricks](README.md) | [Linux Tips & Tricks](../README.md) | [Home](../../../README.md)

## Contents

- [VLAN Sub-Interface on Ubuntu Netplan](#vlan-sub-interface-on-ubuntu-netplan)
- [Configure needrestart for Headless Production Servers](#configure-needrestart-for-headless-production-servers)
- [Prevent Cloud-Init from Overwriting Static Netplan Configs](#prevent-cloud-init-from-overwriting-static-netplan-configs)
- [Identify Ubuntu Phased Update Holds](#identify-ubuntu-phased-update-holds)

## VLAN Sub-Interface on Ubuntu Netplan

Tag a trunk interface (`ens18`) for an isolated storage VLAN (`vlan120`) without taking down management connectivity:

`[ROOT]`
```yaml
# /etc/netplan/20-storage-vlan.yaml
network:
  version: 2
  renderer: networkd
  ethernets:
    ens18:
      dhcp4: false
  vlans:
    vlan120:
      id: 120
      link: ens18
      mtu: 9000
      addresses:
        - 10.120.0.15/24
```

Validate and test with automatic 120-second rollback:

`[ROOT]`
```bash
chmod 0600 /etc/netplan/20-storage-vlan.yaml
netplan try
```

> [!WARNING]
> On Ubuntu 22.04/24.04 cloud images, `systemd-networkd-wait-online.service` can stall boot for 2 minutes if a configured secondary NIC is unplugged. Mark non-critical links with `optional: true` in `/etc/netplan/*.yaml`.

## Configure needrestart for Headless Production Servers

Set `needrestart` to list-only mode during automated upgrades or exclude stateful engines (PostgreSQL, Docker, Containerd) from unexpected automatic restarts:

`[ROOT]`
```bash
cat <<'EOF' > /etc/needrestart/conf.d/90-local.conf
# 'l' = list only, 'a' = auto-restart, 'i' = interactive
$nrconf{restart} = 'l';
# Keep databases and container runtimes out of automatic restarts if switched to 'a'
$nrconf{override_rc}{qr/^docker\.service/} = 0;
$nrconf{override_rc}{qr/^containerd\.service/} = 0;
$nrconf{override_rc}{qr/^postgresql/} = 0;
EOF
```

## Prevent Cloud-Init from Overwriting Static Netplan Configs

On Ubuntu cloud images (Proxmox cloud-init templates, AWS, Hetzner), disable cloud-init network regeneration once you take manual control of `/etc/netplan/`:

`[ROOT]`
```bash
echo 'network: {config: disabled}' > /etc/cloud/cloud.cfg.d/99-disable-network-config.cfg
```

## Identify Ubuntu Phased Update Holds

When `apt upgrade` reports `The following packages have been kept back`, check whether Ubuntu phased rollouts are deferring a package intentionally:

`[NON-ROOT]`
```bash
apt-cache policy $(apt-get -s upgrade | awk '/^  / {print $1}') | grep -E '^[^ ]|phased'
```
