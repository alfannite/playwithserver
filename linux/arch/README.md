# Arch & Derivatives (Arch Linux, CachyOS, EndeavourOS)

> **Inherits from:** [Linux Common](../common/README.md)  
> **Derivatives Covered:** Arch Linux · CachyOS · EndeavourOS

Operations runbooks for rolling Arch systems covering `pacman`, `reflector`, `linux-lts`, `mkinitcpio`, `paru`/`yay`, `nftables`, optional AppArmor, `sshguard`, and `arch-chroot` recovery.

[← Linux Hub](../README.md) | [Arch Tips & Tricks](../../tips-tricks/linux/arch/README.md) | [Arch Images](../../images/linux/arch/README.md) | [Home](../../README.md)

## Runbooks & Derivative Links

| Guide | Scope |
| --- | --- |
| [01-bootstrap.md](01-bootstrap.md) | `pacman.conf`, `reflector`, keyring sync, `linux-lts` + microcode + `mkinitcpio`, `paru`/`yay`, maintenance timers |
| [02-tools.md](02-tools.md) | `pacman`, `paru`/`yay`, `paccache`/`pacdiff`, `reflector`, `downgrade`, `btop`/`sysstat`/`iotop-c`, `bandwhich`, `smartmontools` |
| [03-hardening.md](03-hardening.md) | OpenSSH drop-in, container-safe `nftables` / `ufw`, `sysctl`, optional AppArmor, `sshguard`, `auditd`, `devtools` AUR chroot |
| [04-troubleshooting.md](04-troubleshooting.md) | PGP keyring rebuild, `arch-chroot` boot recovery, `pacman --sysroot`, Arch Linux Archive downgrades, `db.lck` |
| **Tips & Tricks (Inherited)** | [Arch Base](../../tips-tricks/linux/arch/README.md) → [CachyOS](../../tips-tricks/linux/arch/cachyos.md) · [EndeavourOS](../../tips-tricks/linux/arch/endeavouros.md) |
| **Images (ISO & Cloud)** | [Arch, CachyOS & EndeavourOS Images](../../images/linux/arch/README.md) |
