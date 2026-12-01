# Arch Family Images (ISO & Cloud-Init QCOW2)

> **Inherits from:** [Linux Base Image Rules](../README.md)

Official monthly Arch Linux ISOs, `Arch-Linux-x86_64-cloudimg.qcow2`, and derivative live/installer ISOs for **CachyOS** and **EndeavourOS**.

[← Linux Images](../README.md) | [Arch Hub](../../../linux/arch/README.md) | [Home](../../../README.md)

## Official Downloads

| Distribution | Format | Default User | `x86_64` Direct File | Checksums / Portal |
| --- | --- | --- | --- | --- |
| **Arch Linux** | Monthly NetInstall ISO | `root` (live) | [archlinux-x86_64.iso](https://geo.mirror.pkgbuild.com/iso/latest/archlinux-x86_64.iso) | [sha256sums.txt](https://geo.mirror.pkgbuild.com/iso/latest/sha256sums.txt) · [archlinux.org/download/](https://archlinux.org/download/) |
| **Arch Linux** | `cloudimg` (`cloud-init` `qcow2`) | `arch` | [Arch-Linux-x86_64-cloudimg.qcow2](https://geo.mirror.pkgbuild.com/images/latest/Arch-Linux-x86_64-cloudimg.qcow2) | [SHA256](https://geo.mirror.pkgbuild.com/images/latest/Arch-Linux-x86_64-cloudimg.qcow2.SHA256) |
| **CachyOS** | Live/Calamares ISO (`x86_64`) | `liveuser` | [cachyos-desktop-linux-261123.iso](https://mirror.cachyos.org/ISO/desktop/261123/cachyos-desktop-linux-261123.iso) | [sha256](https://mirror.cachyos.org/ISO/desktop/261123/cachyos-desktop-linux-261123.iso.sha256) · [cachyos.org](https://cachyos.org/) |
| **EndeavourOS** | Live/Calamares ISO (`x86_64`) | `liveuser` | [EndeavourOS_Titan-Nova-2026.08.15.iso](https://mirror.albony.in/endeavouros/iso/EndeavourOS_Titan-Nova-2026.08.15.iso) | [sha512sum](https://mirror.albony.in/endeavouros/iso/EndeavourOS_Titan-Nova-2026.08.15.iso.sha512sum) · [endeavouros.com/download/](https://endeavouros.com/download/) |

> [!WARNING]
> Arch cloud images grow old quickly—on first boot, always refresh `archlinux-keyring` before running a full upgrade (`sudo pacman -Sy --needed archlinux-keyring && sudo pacman -Syu`). Never run partial upgrades (`pacman -Sy <pkg>`).
