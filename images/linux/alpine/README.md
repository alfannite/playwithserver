# Alpine Linux Images (ISO, Cloud-Init QCOW2 & RootFS)

> **Inherits from:** [Linux Base Image Rules](../README.md) *(uses OpenRC + `musl`)*

Official Alpine Linux 3.24 ISOs (`standard`, `virtual`, `extended`), UEFI/BIOS cloud-init `.qcow2` images, and minimal root filesystem tarballs.

[← Linux Images](../README.md) | [Alpine Hub](../../../linux/alpine/README.md) | [Home](../../../README.md)

## Official Downloads

| Edition / Format | Provisioner | User | `x86_64` | `aarch64` | Portal / Directory |
| --- | --- | --- | --- | --- | --- |
| **Alpine 3.24 ISOs** | Standard / Virt / Extended | `root` | [v3.24 releases](https://dl-cdn.alpinelinux.org/alpine/v3.24/releases/) | [v3.24 releases](https://dl-cdn.alpinelinux.org/alpine/v3.24/releases/) | [alpinelinux.org/downloads](https://alpinelinux.org/downloads/) |
| **Alpine 3.24 Cloud (UEFI)** | `cloud-init` (`qcow2`) | `alpine` | [qcow2](https://dl-cdn.alpinelinux.org/alpine/latest-stable/releases/cloud/generic_alpine-3.24.1-x86_64-uefi-cloudinit-r0.qcow2) | [qcow2](https://dl-cdn.alpinelinux.org/alpine/latest-stable/releases/cloud/generic_alpine-3.24.1-aarch64-uefi-cloudinit-r0.qcow2) | [Alpine Cloud](https://alpinelinux.org/cloud/) |
| **Alpine 3.24 Cloud (BIOS)** | `cloud-init` (`qcow2`) | `alpine` | [qcow2](https://dl-cdn.alpinelinux.org/alpine/latest-stable/releases/cloud/generic_alpine-3.24.1-x86_64-bios-cloudinit-r0.qcow2) | N/A | [Cloud Dir](https://dl-cdn.alpinelinux.org/alpine/latest-stable/releases/cloud/) |

## Choosing the Right Alpine Variant

- **`virtual` ISO:** Stripped kernel without hardware Wi-Fi/GPU firmware—ideal for KVM/Proxmox VMs and routers.
- **`standard` ISO:** General-purpose bare-metal and diskless `tmpfs` (`lbu`) appliances.
- **Mini Root Filesystem (`alpine-minirootfs-*.tar.gz`):** Lightweight rootfs tarballs under [alpinelinux.org/downloads](https://alpinelinux.org/downloads/) for LXC, Docker `FROM scratch`, and WSL2 `wsl --import`.
