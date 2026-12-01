# openSUSE Base Tips & Tricks

> **Inherits from:** [Linux Base Tips & Tricks](../README.md)  
> **Inherited by:** [openSUSE Leap](leap.md) | [openSUSE Tumbleweed](tumbleweed.md) | [openSUSE MicroOS](microos.md)

Core `zypper` tuning, `snapper` quota sizing, Btrfs copy-on-write (`chattr +C`) database rules, kernel retention (`purge-kernels`), and `zypper ps` service-restart checks inherited across all openSUSE editions.

[← Linux Tips & Tricks](../README.md) | [SUSE Hub](../../../linux/suse/README.md) | [Home](../../../README.md)

## Contents

- [zypper Server Tuning and Clean Queries](#zypper-server-tuning-and-clean-queries)
- [Tuning snapper Quotas and Btrfs Maintenance](#tuning-snapper-quotas-and-btrfs-maintenance)
- [Kernel Retention and purge-kernels](#kernel-retention-and-purge-kernels)
- [Service Restarts After Library Upgrades (zypper ps)](#service-restarts-after-library-upgrades-zypper-ps)

## zypper Server Tuning and Clean Queries

Prevent `zypper` from pulling GUI/docs/locale bloat on headless hosts and enable concurrent downloads in `/etc/zypp/zypp.conf`:

`[ROOT]`
```bash
sudo sed -i 's/^# *solver.onlyRequires =.*/solver.onlyRequires = true/' /etc/zypp/zypp.conf
sudo tee -a /etc/zypp/zypp.conf >/dev/null <<'EOF'
download.max_concurrent_connections = 8
EOF
```

Useful repo/package audits (`[NON-ROOT]`):

```bash
# Packages installed from removed/orphaned repositories
zypper packages --orphaned

# Packages from a specific repository
zypper search --installed-only --repo docker-ce-stable
```

## Tuning snapper Quotas and Btrfs Maintenance

Default `snapper` retention can fill 20–30 GB VM disks. Tighten quotas in `/etc/snapper/configs/root`:

`[ROOT]`
```bash
sudo snapper -c root set-config \
  SPACE_LIMIT=0.25 \
  FREE_LIMIT=0.2 \
  NUMBER_LIMIT=5 \
  NUMBER_LIMIT_IMPORTANT=5 \
  TIMELINE_CREATE=no

sudo snapper cleanup number
sudo snapper cleanup timeline
sudo snapper list
```

Check `btrfsmaintenance` timers (`[NON-ROOT]`):

```bash
systemctl list-timers --all | grep -E 'btrfs|snapper|fstrim'
```

> [!WARNING]
> Running PostgreSQL, MariaDB, or VM QCOW2 images on copy-on-write Btrfs directories causes severe fragmentation unless CoW is disabled (`chattr +C /var/lib/pgsql`) on the **empty** directory before writing data files—or placed on XFS/ext4.

## Kernel Retention and purge-kernels

Control how many fallback kernels remain in `/boot` via `/etc/zypp/zypp.conf`:

```ini
multiversion = provides:multiversion(kernel)
multiversion.kernels = latest,latest-1,running
```

`[ROOT]`
```bash
sudo systemctl start purge-kernels.service
rpm -qa kernel-default
```

## Service Restarts After Library Upgrades (zypper ps)

`[ROOT]`
```bash
sudo zypper ps -sss
sudo zypper ps -s
```
