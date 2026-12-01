# Specialized, Immutable & Appliance Linux Images

> **Inherits from:** [Linux Base Image Rules](README.md)

Independent, immutable container/Kubernetes OSes and router appliances outside the five primary Linux distro trees: **Flatcar Container Linux**, **Talos Linux**, **Gentoo Linux**, and **OpenWrt**.

[← Linux Images](README.md) | [Images Catalog](../README.md) | [Home](../../README.md)

## Official Downloads (ISO, QCOW2, RAW & IMG)

| OS / Variant | Provisioner | User | `x86_64` / `amd64` | `aarch64` / `arm64` | Portal / Directory |
| --- | --- | --- | --- | --- | --- |
| **Flatcar Linux** (Stable) | `Ignition` (`img.bz2`) | `core` | [img.bz2](https://stable.release.flatcar-linux.net/amd64-usr/current/flatcar_production_qemu_image.img.bz2) | [uefi.bz2](https://stable.release.flatcar-linux.net/arm64-usr/current/flatcar_production_qemu_uefi_image.img.bz2) | [Flatcar Releases](https://www.flatcar.org/releases) |
| **Talos Linux** (K8s) | Machine API (`raw.xz` / ISO) | None (API) | [raw.xz](https://factory.talos.dev/image/376567988ad370138ad8b2698212367b8edcb69b5fd68c80be1f2ec7d603b4ba/v1.9.5/nocloud-amd64.raw.xz) | [Talos Factory](https://factory.talos.dev/) | [GitHub Releases](https://github.com/siderolabs/talos/releases) |
| **Gentoo Linux** Cloud | `cloud-init` (`qcow2`) | `gentoo` | [qcow2](https://distfiles.gentoo.org/releases/amd64/autobuilds/current-di-amd64-cloudinit/di-amd64-cloudinit-20261122T164601Z.qcow2) | [Gentoo Downloads](https://www.gentoo.org/downloads/) | [Gentoo Mirrors](https://www.gentoo.org/downloads/mirrors/) |
| **OpenWrt 25.12.6** | EFI raw disk (`img.gz`) | `root` | [img.gz](https://downloads.openwrt.org/releases/25.12.6/targets/x86/64/openwrt-25.12.6-x86-64-generic-ext4-combined-efi.img.gz) | [Targets](https://downloads.openwrt.org/releases/25.12.6/targets/) | [Firmware Selector](https://firmware-selector.openwrt.org/?version=25.12.6) |

## Decompress Before Import

`[NON-ROOT]`
```bash
bzip2 -d flatcar_production_qemu_image.img.bz2
xz -d nocloud-amd64.raw.xz
gzip -d openwrt-25.12.6-x86-64-generic-ext4-combined-efi.img.gz
```
