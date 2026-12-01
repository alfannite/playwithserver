# Alpine Linux Images (ISO, Cloud-Init QCOW2 & RootFS)

> **Inherits from:** [Linux Base Image Rules](../README.md) *(uses OpenRC + `musl`)*

Official Alpine Linux 3.24 ISOs (`standard`, `virtual`, `extended`), UEFI/BIOS cloud-init `.qcow2` images, and minimal root filesystem tarballs.

[← Linux Images](../README.md) | [Alpine Hub](../../../linux/alpine/README.md) | [Home](../../../README.md)

## Official Downloads

| Edition / Format | Provisioner | User | `x86_64` Direct File | `aarch64` Direct File | Portal / Directory |
| --- | --- | --- | --- | --- | --- |
| **Alpine 3.24.4 Virtual ISO** | KVM/VM Optimized | `root` | [alpine-virt-3.24.4-x86_64.iso](https://dl-cdn.alpinelinux.org/alpine/latest-stable/releases/x86_64/alpine-virt-3.24.4-x86_64.iso) | [alpine-virt-3.24.4-aarch64.iso](https://dl-cdn.alpinelinux.org/alpine/latest-stable/releases/aarch64/alpine-virt-3.24.4-aarch64.iso) | [alpinelinux.org/downloads](https://alpinelinux.org/downloads/) |
| **Alpine 3.24.4 Standard ISO** | Bare-Metal / `lbu` | `root` | [alpine-standard-3.24.4-x86_64.iso](https://dl-cdn.alpinelinux.org/alpine/latest-stable/releases/x86_64/alpine-standard-3.24.4-x86_64.iso) | [alpine-standard-3.24.4-aarch64.iso](https://dl-cdn.alpinelinux.org/alpine/latest-stable/releases/aarch64/alpine-standard-3.24.4-aarch64.iso) | [v3.24 releases](https://dl-cdn.alpinelinux.org/alpine/v3.24/releases/) |
| **Alpine 3.24.1 Cloud (UEFI)** | `cloud-init` (`qcow2`) | `alpine` | [qcow2](https://dl-cdn.alpinelinux.org/alpine/latest-stable/releases/cloud/generic_alpine-3.24.1-x86_64-uefi-cloudinit-r0.qcow2) | [qcow2](https://dl-cdn.alpinelinux.org/alpine/latest-stable/releases/cloud/generic_alpine-3.24.1-aarch64-uefi-cloudinit-r0.qcow2) | [Alpine Cloud](https://alpinelinux.org/cloud/) |
| **Alpine 3.24.1 Cloud (BIOS)** | `cloud-init` (`qcow2`) | `alpine` | [qcow2](https://dl-cdn.alpinelinux.org/alpine/latest-stable/releases/cloud/generic_alpine-3.24.1-x86_64-bios-cloudinit-r0.qcow2) | N/A | [Cloud Dir](https://dl-cdn.alpinelinux.org/alpine/latest-stable/releases/cloud/) |
| **Alpine 3.24.4 Mini RootFS** | LXC / WSL / Container | `root` | [alpine-minirootfs-3.24.4-x86_64.tar.gz](https://dl-cdn.alpinelinux.org/alpine/latest-stable/releases/x86_64/alpine-minirootfs-3.24.4-x86_64.tar.gz) | [aarch64 dir](https://dl-cdn.alpinelinux.org/alpine/latest-stable/releases/aarch64/) | [alpinelinux.org/downloads](https://alpinelinux.org/downloads/) |

## Choosing the Right Alpine Variant

- **`virtual` ISO:** Stripped kernel without hardware Wi-Fi/GPU firmware—ideal for KVM/Proxmox VMs and routers.
- **`standard` ISO:** General-purpose bare-metal and diskless `tmpfs` (`lbu`) appliances.
- **Mini Root Filesystem (`alpine-minirootfs-*.tar.gz`):** Lightweight rootfs tarballs under [alpinelinux.org/downloads](https://alpinelinux.org/downloads/) for LXC, Docker `FROM scratch`, and WSL2 `wsl --import`.
