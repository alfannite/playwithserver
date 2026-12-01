# Arch Family Images (ISO & Cloud-Init QCOW2)

> **Inherits from:** [Linux Base Image Rules](../README.md)

Official monthly Arch Linux ISOs, `Arch-Linux-x86_64-cloudimg.qcow2`, and derivative live/installer ISOs for **CachyOS** and **EndeavourOS**.

[← Linux Images](../README.md) | [Arch Hub](../../../linux/arch/README.md) | [Home](../../../README.md)

## Official Downloads

| Distribution | Format | Default User | `x86_64` | Checksums / Portal |
| --- | --- | --- | --- | --- |
| **Arch Linux** | Monthly NetInstall ISO | `root` (live) | [archlinux.org/download/](https://archlinux.org/download/) | [Release Signatures](https://archlinux.org/download/) |
| **Arch Linux** | `cloudimg` (`cloud-init` `qcow2`) | `arch` | [qcow2](https://geo.mirror.pkgbuild.com/images/latest/Arch-Linux-x86_64-cloudimg.qcow2) | [SHA256](https://geo.mirror.pkgbuild.com/images/latest/Arch-Linux-x86_64-cloudimg.qcow2.SHA256) |
| **CachyOS** | Live/Calamares ISO (`x86_64`) | `liveuser` | [mirror.cachyos.org](https://mirror.cachyos.org/) | [cachyos.org](https://cachyos.org/) |
| **EndeavourOS** | Live/Calamares ISO (`x86_64`) | `liveuser` | [endeavouros.com/downloads/](https://endeavouros.com/downloads/) | [endeavouros.com/downloads/](https://endeavouros.com/downloads/) |

> [!WARNING]
> Arch cloud images grow old quickly—on first boot, always refresh `archlinux-keyring` before running a full upgrade (`sudo pacman -Sy --needed archlinux-keyring && sudo pacman -Syu`). Never run partial upgrades (`pacman -Sy <pkg>`).
