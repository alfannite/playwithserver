# CachyOS Tips & Tricks

> **Inherits from:** [Linux Base Tips & Tricks](../README.md) → [Arch Base Tips & Tricks](README.md)

CachyOS-specific optimizations: checking `x86-64-v3`/`v4` microarchitecture repo compatibility, ranking CachyOS + Arch mirrors together, managing `linux-cachyos` BORE/LTO kernels, and safe `paru` AUR review habits.

[← Arch Tips & Tricks](README.md) | [Arch Images](../../../images/linux/arch/README.md) | [Home](../../../README.md)

## Contents

- [Verify x86-64-v3 / v4 Repo Compatibility](#verify-x86-64-v3--v4-repo-compatibility)
- [Rank CachyOS and Arch Mirrors Together](#rank-cachyos-and-arch-mirrors-together)
- [Kernel Pairing and paru Review Discipline](#kernel-pairing-and-paru-review-discipline)

## Verify x86-64-v3 / v4 Repo Compatibility

CachyOS compiles optimized packages for `x86-64-v3` (AVX2) and `x86-64-v4` (AVX-512). Always verify CPU support before enabling v3/v4 repositories on bare metal or VMs:

`[NON-ROOT]`
```bash
/lib/ld-linux-x86-64.so.2 --help | grep supported
```

> [!WARNING]
> Inside Proxmox/KVM VMs, set VM CPU Type to **`host`** (or `x86-64-v3`). Leaving CPU Type as `kvm64` or `x86-64-v2-AES` causes `Illegal instruction (core dumped)` crashes on `cachyos-v3`/`v4` binaries.

## Rank CachyOS and Arch Mirrors Together

Use `cachyos-rate-mirrors` instead of running `reflector` alone so both CachyOS binary caches and upstream Arch mirrors stay synchronized:

`[ROOT]`
```bash
sudo cachyos-rate-mirrors
sudo pacman -Syu
```

## Kernel Pairing and paru Review Discipline

- Pair `linux-cachyos` with `linux-lts` (`sudo pacman -S --needed linux-lts linux-lts-headers`) on servers so a custom scheduler/LTO regression has an instant boot fallback.
- CachyOS ships `paru` by default—inspect every `PKGBUILD` diff before confirming builds, and avoid passing `--noconfirm` on AUR upgrades.
