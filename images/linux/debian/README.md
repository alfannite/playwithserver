# Debian Images (ISO & Cloud-Init QCOW2)

> **Inherits from:** [Linux Base Image Rules](../README.md)  
> **Inherited by:** [Ubuntu](ubuntu.md) | [Proxmox VE](proxmox.md) | [Kali Linux](kali.md)

Official Debian installation ISOs (`netinst` / DVD) and verified `genericcloud`, `generic`, and `nocloud` cloud-init `.qcow2` images for Debian 11, 12, and 13.

[← Linux Images](../README.md) | [Debian Hub](../../../linux/debian/README.md) | [Home](../../../README.md)

## Contents

- [Installer ISOs (Netinst & Full Media)](#installer-isos-netinst--full-media)
- [Cloud-Init Disk Images (qcow2)](#cloud-init-disk-images-qcow2)
- [Debian Image Selection Notes](#debian-image-selection-notes)

## Installer ISOs (Netinst & Full Media)

| Release | Edition | amd64 (`x86_64`) | arm64 (`aarch64`) | Directory / Checksums |
| --- | --- | --- | --- | --- |
| **Debian 13 (Trixie)** | `netinst` ISO | [cdimage current](https://cdimage.debian.org/debian-cd/current/amd64/iso-cd/) | [arm64 iso-cd](https://cdimage.debian.org/debian-cd/current/arm64/iso-cd/) | [SHA512SUMS](https://cdimage.debian.org/debian-cd/current/amd64/iso-cd/SHA512SUMS) |
| **Debian 13 (Trixie)** | DVD-1 ISO | [amd64 iso-dvd](https://cdimage.debian.org/debian-cd/current/amd64/iso-dvd/) | [arm64 iso-dvd](https://cdimage.debian.org/debian-cd/current/arm64/iso-dvd/) | [Debian CD Current](https://cdimage.debian.org/debian-cd/current/) |
| **Debian Archive** | Debian 12 / 11 ISOs | [cdimage archive](https://cdimage.debian.org/cdimage/archive/) | [cdimage archive](https://cdimage.debian.org/cdimage/archive/) | [Debian Archive](https://cdimage.debian.org/cdimage/archive/) |

## Cloud-Init Disk Images (qcow2)

| Release | Variant | Default User | amd64 (`x86_64`) | arm64 (`aarch64`) | Checksums |
| --- | --- | --- | --- | --- | --- |
| **Debian 13 (Trixie)** | `genericcloud` | `debian` | [qcow2](https://cloud.debian.org/images/cloud/trixie/latest/debian-13-genericcloud-amd64.qcow2) | [qcow2](https://cloud.debian.org/images/cloud/trixie/latest/debian-13-genericcloud-arm64.qcow2) | [SHA512](https://cloud.debian.org/images/cloud/trixie/latest/SHA512SUMS) |
| **Debian 13 (Trixie)** | `generic` | `debian` | [qcow2](https://cloud.debian.org/images/cloud/trixie/latest/debian-13-generic-amd64.qcow2) | [qcow2](https://cloud.debian.org/images/cloud/trixie/latest/debian-13-generic-arm64.qcow2) | [SHA512](https://cloud.debian.org/images/cloud/trixie/latest/SHA512SUMS) |
| **Debian 12 (Bookworm)** | `genericcloud` | `debian` | [qcow2](https://cloud.debian.org/images/cloud/bookworm/latest/debian-12-genericcloud-amd64.qcow2) | [qcow2](https://cloud.debian.org/images/cloud/bookworm/latest/debian-12-genericcloud-arm64.qcow2) | [SHA512](https://cloud.debian.org/images/cloud/bookworm/latest/SHA512SUMS) |
| **Debian 12 (Bookworm)** | `generic` | `debian` | [qcow2](https://cloud.debian.org/images/cloud/bookworm/latest/debian-12-generic-amd64.qcow2) | [qcow2](https://cloud.debian.org/images/cloud/bookworm/latest/debian-12-generic-arm64.qcow2) | [SHA512](https://cloud.debian.org/images/cloud/bookworm/latest/SHA512SUMS) |
| **Debian 12 (Bookworm)** | `nocloud` | `root` | [qcow2](https://cloud.debian.org/images/cloud/bookworm/latest/debian-12-nocloud-amd64.qcow2) | [Index](https://cloud.debian.org/images/cloud/bookworm/latest/) | [SHA512](https://cloud.debian.org/images/cloud/bookworm/latest/SHA512SUMS) |
| **Debian 11 (Bullseye)** | `genericcloud` | `debian` | [qcow2](https://cloud.debian.org/images/cloud/bullseye/latest/debian-11-genericcloud-amd64.qcow2) | [qcow2](https://cloud.debian.org/images/cloud/bullseye/latest/debian-11-genericcloud-arm64.qcow2) | [SHA512](https://cloud.debian.org/images/cloud/bullseye/latest/SHA512SUMS) |

## Debian Image Selection Notes

- **`genericcloud`:** Lean kernel (`linux-image-cloud-amd64`) stripping bare-metal firmware/GPU modules for fast Proxmox/KVM/cloud boot.
- **`generic`:** Full standard Debian kernel (`linux-image-amd64`) required when passing through physical PCIe/USB/GPU hardware via VFIO.
- **`nocloud`:** Omits `cloud-init` and allows passwordless console login as `root`—strictly for isolated local lab tests.

Verify downloaded images before importing (`[NON-ROOT]`):

```bash
curl -fLO https://cloud.debian.org/images/cloud/trixie/latest/SHA512SUMS
sha512sum --ignore-missing -c SHA512SUMS
```
