# Ubuntu Server Images (ISO, Cloud-Init & Minimal)

> **Inherits from:** [Linux Base Image Rules](../README.md) → [Debian Images](README.md)

Official Ubuntu Server live installer ISOs, cloud-init `.img` (QCOW2), and minimal container/K8s node images for 22.04 LTS, 24.04 LTS, and 26.04 LTS.

[← Debian Images](README.md) | [Ubuntu Tips & Tricks](../../../tips-tricks/linux/debian/ubuntu.md) | [Home](../../../README.md)

## Contents

- [Installer ISOs (Live Server)](#installer-isos-live-server)
- [Cloud-Init Images (.img / qcow2)](#cloud-init-images-img--qcow2)
- [Ubuntu Image Quirks](#ubuntu-image-quirks)

## Installer ISOs (Live Server Direct Links)

| Release | Edition | amd64 (`x86_64`) Direct ISO | arm64 (`aarch64`) Direct ISO | Checksums |
| --- | --- | --- | --- | --- |
| **Ubuntu 26.04.1 LTS (Resolute)** | Live Server ISO | [ubuntu-26.04.1-live-server-amd64.iso](https://releases.ubuntu.com/26.04/ubuntu-26.04.1-live-server-amd64.iso) | [ubuntu-26.04.1-live-server-arm64.iso](https://cdimage.ubuntu.com/releases/26.04/release/ubuntu-26.04.1-live-server-arm64.iso) | [SHA256SUMS](https://releases.ubuntu.com/26.04/SHA256SUMS) |
| **Ubuntu 24.04.5 LTS (Noble)** | Live Server ISO | [ubuntu-24.04.5-live-server-amd64.iso](https://releases.ubuntu.com/24.04/ubuntu-24.04.5-live-server-amd64.iso) | [ubuntu-24.04.5-live-server-arm64.iso](https://cdimage.ubuntu.com/releases/24.04/release/ubuntu-24.04.5-live-server-arm64.iso) | [SHA256SUMS](https://releases.ubuntu.com/24.04/SHA256SUMS) |
| **Ubuntu 22.04.5 LTS (Jammy)** | Live Server ISO | [ubuntu-22.04.5-live-server-amd64.iso](https://releases.ubuntu.com/22.04/ubuntu-22.04.5-live-server-amd64.iso) | [ubuntu-22.04.5-live-server-arm64.iso](https://cdimage.ubuntu.com/releases/22.04/release/ubuntu-22.04.5-live-server-arm64.iso) | [SHA256SUMS](https://releases.ubuntu.com/22.04/SHA256SUMS) |
| **Ubuntu Ports Index** | Alternative Architectures | [releases.ubuntu.com](https://releases.ubuntu.com/24.04/) | [cdimage.ubuntu.com/releases/](https://cdimage.ubuntu.com/releases/) | Per-release directory |

## Cloud-Init Images (.img / qcow2)

| Release | Variant | User | amd64 (`x86_64`) | arm64 (`aarch64`) | Checksums |
| --- | --- | --- | --- | --- | --- |
| **Ubuntu 26.04 LTS** | Server | `ubuntu` | [img (qcow2)](https://cloud-images.ubuntu.com/resolute/current/resolute-server-cloudimg-amd64.img) | [img (qcow2)](https://cloud-images.ubuntu.com/resolute/current/resolute-server-cloudimg-arm64.img) | [SHA256](https://cloud-images.ubuntu.com/resolute/current/SHA256SUMS) |
| **Ubuntu 26.04 LTS** | Minimal | `ubuntu` | [img (qcow2)](https://cloud-images.ubuntu.com/minimal/releases/resolute/release/ubuntu-26.04-minimal-cloudimg-amd64.img) | [img (qcow2)](https://cloud-images.ubuntu.com/minimal/releases/resolute/release/ubuntu-26.04-minimal-cloudimg-arm64.img) | [Index](https://cloud-images.ubuntu.com/minimal/releases/resolute/release/) |
| **Ubuntu 24.04 LTS** | Server | `ubuntu` | [img (qcow2)](https://cloud-images.ubuntu.com/noble/current/noble-server-cloudimg-amd64.img) | [img (qcow2)](https://cloud-images.ubuntu.com/noble/current/noble-server-cloudimg-arm64.img) | [SHA256](https://cloud-images.ubuntu.com/noble/current/SHA256SUMS) |
| **Ubuntu 24.04 LTS** | Minimal | `ubuntu` | [img (qcow2)](https://cloud-images.ubuntu.com/minimal/releases/noble/release/ubuntu-24.04-minimal-cloudimg-amd64.img) | [img (qcow2)](https://cloud-images.ubuntu.com/minimal/releases/noble/release/ubuntu-24.04-minimal-cloudimg-arm64.img) | [Index](https://cloud-images.ubuntu.com/minimal/releases/noble/release/) |
| **Ubuntu 22.04 LTS** | Server | `ubuntu` | [img (qcow2)](https://cloud-images.ubuntu.com/jammy/current/jammy-server-cloudimg-amd64.img) | [img (qcow2)](https://cloud-images.ubuntu.com/jammy/current/jammy-server-cloudimg-arm64.img) | [SHA256](https://cloud-images.ubuntu.com/jammy/current/SHA256SUMS) |
| **Ubuntu 22.04 LTS** | Minimal | `ubuntu` | [img (qcow2)](https://cloud-images.ubuntu.com/minimal/releases/jammy/release/ubuntu-22.04-minimal-cloudimg-amd64.img) | [Index](https://cloud-images.ubuntu.com/minimal/releases/jammy/release/) | [Index](https://cloud-images.ubuntu.com/minimal/releases/jammy/release/) |

## Ubuntu Image Quirks

> [!WARNING]
> Ubuntu `.img` files are **QCOW2 internally** (confirm with `qemu-img info`). Ubuntu Minimal images omit `vim`, `man`, and interactive docs for faster boot and smaller footprints—ideal for automated Kubernetes/Docker nodes.

- On Ubuntu cloud-init images, `/etc/ssh/sshd_config.d/50-cloud-init.conf` or `60-cloudimg-settings.conf` may set `PasswordAuthentication yes`. Override with a `10-hardening.conf` drop-in (first-match-wins).
- For WSL2 rootfs distribution, install directly via `wsl --install -d Ubuntu-24.04` or download official WSL tarballs from [cloud-images.ubuntu.com/wsl/](https://cloud-images.ubuntu.com/wsl/).
