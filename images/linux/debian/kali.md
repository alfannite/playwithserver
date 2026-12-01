# Kali Linux Images (ISO & Cloud-Init)

> **Inherits from:** [Linux Base Image Rules](../README.md) → [Debian Images](README.md)

Official Kali Linux installer ISOs, live ISOs, and `genericcloud` `.tar.xz` cloud-init images for security assessment and authorized lab environments.

[← Debian Images](README.md) | [Debian Hub](../../../linux/debian/README.md) | [Home](../../../README.md)

## Official Downloads

| Release | Format | Default User | amd64 (`x86_64`) | arm64 (`aarch64`) | Directory / Checksums |
| --- | --- | --- | --- | --- | --- |
| **Kali 2026.3** | Installer ISO | Custom | [iso](https://cdimage.kali.org/current/kali-linux-2026.3-installer-amd64.iso) | [cdimage.kali.org](https://cdimage.kali.org/current/) | [SHA256SUMS](https://cdimage.kali.org/current/SHA256SUMS) |
| **Kali 2026.3** | Cloud (`genericcloud`) | `kali` | [tar.xz](https://kali.download/cloud-images/current/kali-linux-2026.3-cloud-genericcloud-amd64.tar.xz) | [tar.xz](https://kali.download/cloud-images/current/kali-linux-2026.3-cloud-genericcloud-arm64.tar.xz) | [Kali Cloud](https://kali.download/cloud-images/current/) |
| **Kali Portal** | Live / Prebuilt QEMU/VMware | `kali` | [kali.org/get-kali](https://www.kali.org/get-kali/) | [kali.org/get-kali](https://www.kali.org/get-kali/) | [Kali Docs](https://www.kali.org/get-kali/) |

## Unpack Cloud Image Before Proxmox/KVM Import

`[NON-ROOT]`
```bash
tar -xf kali-linux-2026.3-cloud-genericcloud-amd64.tar.xz
qemu-img info disk.raw
```
