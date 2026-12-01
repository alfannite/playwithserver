# openSUSE & Derivatives (Leap, Tumbleweed, MicroOS)

> **Inherits from:** [Linux Common](../common/README.md)  
> **Derivatives Covered:** openSUSE Leap · openSUSE Tumbleweed · openSUSE MicroOS

Operations runbooks for openSUSE covering `zypper`, `snapper` Btrfs snapshots, `transactional-update`, `combustion`/`ignition`, YaST CLI, `firewalld`, SELinux/AppArmor, and `wicked`/`NetworkManager`.

[← Linux Hub](../README.md) | [SUSE Tips & Tricks](../../tips-tricks/linux/suse/README.md) | [SUSE Images](../../images/linux/suse/README.md) | [Home](../../README.md)

## Runbooks & Derivative Links

| Guide | Scope |
| --- | --- |
| [01-bootstrap.md](01-bootstrap.md) | Leap `up` vs Tumbleweed `dup` vs MicroOS `transactional-update`, `combustion`, `rebootmgr`, `targetpw` fix, `snapper` |
| [02-tools.md](02-tools.md) | `zypper ps`/`addlock`, `snapper`, `transactional-update`, `yast2` CLI, `firewalld`, `btrfs`, `semanage`/`aa-status` |
| [03-hardening.md](03-hardening.md) | `/usr/etc` SSH drop-ins, container-safe `firewalld`, SELinux (TW/MicroOS) vs AppArmor (Leap), `auditd`, `sshguard` |
| [04-troubleshooting.md](04-troubleshooting.md) | GRUB read-only `snapper rollback`, Btrfs `ENOSPC` balance, `transactional-update` recovery, `packagekit` lock |
| **Tips & Tricks (Inherited)** | [SUSE Base](../../tips-tricks/linux/suse/README.md) → [Leap](../../tips-tricks/linux/suse/leap.md) · [Tumbleweed](../../tips-tricks/linux/suse/tumbleweed.md) · [MicroOS](../../tips-tricks/linux/suse/microos.md) |
| **Images (ISO & Cloud)** | [openSUSE Leap, Tumbleweed & MicroOS Images](../../images/linux/suse/README.md) |
