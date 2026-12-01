# EndeavourOS Tips & Tricks

> **Inherits from:** [Linux Base Tips & Tricks](../README.md) → [Arch Base Tips & Tricks](README.md)

EndeavourOS-specific tooling and workflows: `eos-rankmirrors`, `yay` AUR maintenance, `eos-update`, and `dracut` vs `mkinitcpio` awareness on modern installs.

[← Arch Tips & Tricks](README.md) | [Arch Images](../../../images/linux/arch/README.md) | [Home](../../../README.md)

## Contents

- [Rank EndeavourOS + Arch Mirrors](#rank-endeavouros--arch-mirrors)
- [dracut vs mkinitcpio on EndeavourOS](#dracut-vs-mkinitcpio-on-endeavouros)
- [Safe Update Checks and yay Usage](#safe-update-checks-and-yay-usage)

## Rank EndeavourOS + Arch Mirrors

`[ROOT]`
```bash
sudo eos-rankmirrors
sudo reflector --protocol https --age 12 --latest 20 --fastest 10 --sort rate --save /etc/pacman.d/mirrorlist
```

## dracut vs mkinitcpio on EndeavourOS

Recent EndeavourOS installs default to **`dracut`** (with `kernel-install` + `systemd-boot`) instead of `mkinitcpio`. Verify which initramfs generator your host uses before editing hooks:

`[NON-ROOT]` / `[ROOT]`
```bash
pacman -Q dracut mkinitcpio 2>/dev/null

# Rebuild all boot images if using dracut + kernel-install [ROOT]
sudo reinstall-kernels
```

> [!WARNING]
> Do not blindly edit `/etc/mkinitcpio.conf` on an EndeavourOS system running `dracut`; place drop-in module overrides in `/etc/dracut.conf.d/` and run `sudo reinstall-kernels` (or `dracut-rebuild`).

## Safe Update Checks and yay Usage

`[NON-ROOT]`
```bash
# Check Arch + EndeavourOS + AUR pending updates safely
checkupdates
yay -Qua

# Upgrade official + AUR packages interactively
yay -Syu
```
