# Arch Linux Base Tips & Tricks

> **Inherits from:** [Linux Base Tips & Tricks](../README.md)  
> **Inherited by:** [CachyOS](cachyos.md) | [EndeavourOS](endeavouros.md)

High-leverage `pacman` hooks, `.pacnew` merging, `mkinitcpio` zstd/systemd hooks & UKIs, `kernel-modules-hook`, and ZRAM tuning inherited by Arch Linux and all Arch derivatives.

[← Linux Tips & Tricks](../README.md) | [Arch Hub](../../../linux/arch/README.md) | [Home](../../../README.md)

## Contents

- [Custom Pacman Hooks](#custom-pacman-hooks)
- [Managing .pacnew and .pacsave Files](#managing-pacnew-and-pacsave-files)
- [High-Signal Pacman Queries and Package Lists](#high-signal-pacman-queries-and-package-lists)
- [Initramfs Optimization and Unified Kernel Images](#initramfs-optimization-and-unified-kernel-images)
- [Surviving Kernel Upgrades Without Rebooting](#surviving-kernel-upgrades-without-rebooting)
- [ZRAM Swap and Kernel Tuning](#zram-swap-and-kernel-tuning)

## Custom Pacman Hooks

Drop-in `alpm-hooks` in `/etc/pacman.d/hooks/` execute automatically around `pacman` transactions.

`[ROOT]`
```ini
# /etc/pacman.d/hooks/90-paccache.hook
[Trigger]
Operation = Upgrade
Operation = Install
Operation = Remove
Type = Package
Target = *

[Action]
Description = Pruning pacman cache (keeping 2 versions)...
When = PostTransaction
Exec = /usr/bin/paccache -rk2
```

```ini
# /etc/pacman.d/hooks/95-pacnew-alert.hook
[Trigger]
Operation = Upgrade
Type = Package
Target = *

[Action]
Description = Checking for .pacnew files...
When = PostTransaction
Exec = /usr/bin/sh -c 'pacdiff -o | sed "s/^/  PACNEW: /"'
```

> [!WARNING]
> Keep `PreTransaction` hooks fast and non-interactive. If a `PreTransaction` hook with `AbortOnFail` exits non-zero, `pacman` cancels the entire upgrade.

## Managing .pacnew and .pacsave Files

`[NON-ROOT]` / `[ROOT]`
```bash
# List pending .pacnew/.pacsave files safely [NON-ROOT]
pacdiff -o

# Merge interactively with vimdiff/nvim [ROOT]
sudo DIFFPROG="nvim -d" pacdiff

# Quick diff [NON-ROOT]
diff -u /etc/mkinitcpio.conf /etc/mkinitcpio.conf.pacnew
```

> [!CAUTION]
> Never blindly `(O)verwrite` `/etc/shadow`, `/etc/passwd`, `/etc/group`, `/etc/gshadow`, or `/etc/fstab` with a `.pacnew` file—overwriting `/etc/shadow` locks out every local user on the system.

## High-Signal Pacman Queries and Package Lists

`[NON-ROOT]` / `[ROOT]`
```bash
# Export reproducible package manifests [NON-ROOT]
pacman -Qqen > native-packages.txt
pacman -Qqem > aur-packages.txt

# Restore native packages on a fresh host [ROOT]
sudo pacman -S --needed - < native-packages.txt

# Check pending updates safely WITHOUT modifying /var/lib/pacman/sync/ [NON-ROOT]
checkupdates

# List explicitly installed packages sorted by installed size [NON-ROOT]
pacman -Qi | awk '/^Name/{name=$3} /^Installed Size/{print $4$5, name}' | sort -hr | head -n 25

# Remove unused orphan dependencies [ROOT]
pacman -Qdtq
sudo pacman -Rns $(pacman -Qdtq)

# Check Arch news feed before major upgrades [NON-ROOT]
curl -s https://archlinux.org/feeds/news/ | grep -oP '(?<=<title>).*?(?=</title>)' | sed -n '2,6p'
```

## Initramfs Optimization and Unified Kernel Images

Switch from legacy `udev` hooks to `systemd` hooks in `/etc/mkinitcpio.conf` with parallel `zstd`:

`[ROOT]`
```bash
# /etc/mkinitcpio.conf snippet (non-encrypted standard server)
# HOOKS=(base systemd autodetect microcode modconf kms keyboard sd-vconsole block filesystems fsck)
# COMPRESSION="zstd"
# COMPRESSION_OPTIONS=(-3 -T0)

sudo mkinitcpio -P
ls -lh /boot/initramfs-*.img
```

> [!WARNING]
> When switching from `udev` to `systemd` hooks on a LUKS-encrypted root, replace `encrypt` with `sd-encrypt` and convert `cryptdevice=UUID=...:root` kernel parameters to `rd.luks.name=UUID=root`.

## Surviving Kernel Upgrades Without Rebooting

Upgrading `linux` removes `/usr/lib/modules/<old-running-kernel>/` immediately, breaking subsequent `modprobe` calls (WireGuard, Docker overlay, USB) until reboot. Preserve the active module directory until next boot:

`[ROOT]`
```bash
sudo pacman -S --needed kernel-modules-hook
sudo systemctl enable --now linux-modules-cleanup.service
```

Check whether running kernel differs from installed package (`[NON-ROOT]`):

```bash
echo "Running:   $(uname -r)"
echo "Installed: $(pacman -Q linux linux-lts linux-cachyos 2>/dev/null)"
```

## ZRAM Swap and Kernel Tuning

`[ROOT]`
```bash
sudo pacman -S --needed zram-generator

sudo tee /etc/systemd/zram-generator.conf >/dev/null <<'EOF'
[zram0]
zram-size = min(ram / 2, 8192)
compression-algorithm = zstd
swap-priority = 100
EOF

sudo systemctl daemon-reload
sudo systemctl start systemd-zram-setup@zram0.service
zramctl
```
