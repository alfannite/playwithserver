# BSD Images (ISO, USB Memstick & Cloud-Init QCOW2)

> **Inherits from:** [Images Catalog Root](../README.md)

Official FreeBSD 15.0-RELEASE installation ISOs, USB memstick images, and ZFS/UFS cloud-init `qcow2.xz` virtual machine images.

[← Images Catalog](../README.md) | [Home](../../README.md)

## Official Downloads (FreeBSD 15.0-RELEASE)

| Edition / Format | Filesystem | Default User | `amd64` (`x86_64`) | `arm64` (`aarch64`) | Directory |
| --- | --- | --- | --- | --- | --- |
| **Installer DVD ISO** | ZFS / UFS | Custom | [dvd1.iso](https://download.freebsd.org/releases/ISO-IMAGES/15.0/FreeBSD-15.0-RELEASE-amd64-dvd1.iso) | [arm64-dvd1.iso](https://download.freebsd.org/releases/ISO-IMAGES/15.0/FreeBSD-15.0-RELEASE-arm64-aarch64-dvd1.iso) | [ISO-IMAGES/15.0](https://download.freebsd.org/releases/ISO-IMAGES/15.0/) |
| **USB Memstick Image** | Installer | Custom | [memstick.img](https://download.freebsd.org/releases/ISO-IMAGES/15.0/FreeBSD-15.0-RELEASE-amd64-memstick.img) | [arm64-memstick.img](https://download.freebsd.org/releases/ISO-IMAGES/15.0/FreeBSD-15.0-RELEASE-arm64-aarch64-memstick.img) | [ISO-IMAGES/15.0](https://download.freebsd.org/releases/ISO-IMAGES/15.0/) |
| **Cloud-Init VM (`qcow2.xz`)** | ZFS root | `freebsd` | [qcow2.xz](https://download.freebsd.org/releases/VM-IMAGES/15.0-RELEASE/amd64/Latest/FreeBSD-15.0-RELEASE-amd64-BASIC-CLOUDINIT-zfs.qcow2.xz) | [qcow2.xz](https://download.freebsd.org/releases/VM-IMAGES/15.0-RELEASE/aarch64/Latest/FreeBSD-15.0-RELEASE-arm64-aarch64-BASIC-CLOUDINIT-zfs.qcow2.xz) | [VM-IMAGES/15.0](https://download.freebsd.org/releases/VM-IMAGES/15.0-RELEASE/) |
| **Cloud-Init VM (`qcow2.xz`)** | UFS root | `freebsd` | [qcow2.xz](https://download.freebsd.org/releases/VM-IMAGES/15.0-RELEASE/amd64/Latest/FreeBSD-15.0-RELEASE-amd64-BASIC-CLOUDINIT-ufs.qcow2.xz) | [qcow2.xz](https://download.freebsd.org/releases/VM-IMAGES/15.0-RELEASE/aarch64/Latest/FreeBSD-15.0-RELEASE-arm64-aarch64-BASIC-CLOUDINIT-ufs.qcow2.xz) | [VM-IMAGES/15.0](https://download.freebsd.org/releases/VM-IMAGES/15.0-RELEASE/) |

Decompress `.qcow2.xz` before importing into Proxmox or KVM (`[NON-ROOT]`):

```bash
xz -d FreeBSD-15.0-RELEASE-amd64-BASIC-CLOUDINIT-zfs.qcow2.xz
```
