# Fedora Server, Cloud & CoreOS Images

> **Inherits from:** [Linux Base Image Rules](../README.md) → [Red Hat Base Image Rules](README.md)

Official Fedora Server ISOs, Fedora Cloud Base `qcow2` images, and immutable Fedora CoreOS `qcow2.xz` / live ISOs (Ignition).

[← Red Hat Images](README.md) | [Fedora Tips & Tricks](../../../tips-tricks/linux/redhat/fedora.md) | [Home](../../../README.md)

## Official Downloads

| Edition / Release | Provisioner | User | `x86_64` | `aarch64` | Index / Portal |
| --- | --- | --- | --- | --- | --- |
| **Fedora 45 Server** | Anaconda ISO | Custom | [netinst.iso](https://download.fedoraproject.org/pub/fedora/linux/releases/45/Server/x86_64/iso/Fedora-Server-netinst-x86_64-45-1.4.iso) · [dvd.iso](https://download.fedoraproject.org/pub/fedora/linux/releases/45/Server/x86_64/iso/Fedora-Server-dvd-x86_64-45-1.4.iso) | [netinst.iso](https://download.fedoraproject.org/pub/fedora/linux/releases/45/Server/aarch64/iso/Fedora-Server-netinst-aarch64-45-1.4.iso) | [Fedora Server](https://getfedora.org/en/server/) |
| **Fedora Cloud 45** | `cloud-init` | `fedora` | [qcow2](https://download.fedoraproject.org/pub/fedora/linux/releases/45/Cloud/x86_64/images/Fedora-Cloud-Base-Generic-45-1.4.x86_64.qcow2) | [qcow2](https://download.fedoraproject.org/pub/fedora/linux/releases/45/Cloud/aarch64/images/Fedora-Cloud-Base-Generic-45-1.4.aarch64.qcow2) | [Index](https://download.fedoraproject.org/pub/fedora/linux/releases/45/Cloud/x86_64/images/) |
| **Fedora Cloud 44** | `cloud-init` | `fedora` | [qcow2](https://download.fedoraproject.org/pub/fedora/linux/releases/44/Cloud/x86_64/images/Fedora-Cloud-Base-Generic-44-1.7.x86_64.qcow2) | [qcow2](https://download.fedoraproject.org/pub/fedora/linux/releases/44/Cloud/aarch64/images/Fedora-Cloud-Base-Generic-44-1.7.aarch64.qcow2) | [Index](https://download.fedoraproject.org/pub/fedora/linux/releases/44/Cloud/x86_64/images/) |
| **Fedora CoreOS 45** | `Ignition` (`qcow2.xz`) | `core` | [qcow2.xz](https://builds.coreos.fedoraproject.org/prod/streams/stable/builds/45.20261030.3.1/x86_64/fedora-coreos-45.20261030.3.1-qemu.x86_64.qcow2.xz) | [qcow2.xz](https://builds.coreos.fedoraproject.org/prod/streams/stable/builds/45.20261030.3.1/aarch64/fedora-coreos-45.20261030.3.1-qemu.aarch64.qcow2.xz) | [CoreOS Portal](https://getfedora.org/coreos/download/) |
| **Fedora CoreOS 45** | Live Bare-Metal ISO | `core` | [live.iso](https://builds.coreos.fedoraproject.org/prod/streams/stable/builds/45.20261030.3.1/x86_64/fedora-coreos-45.20261030.3.1-live-iso.x86_64.iso) | [CoreOS Portal](https://getfedora.org/coreos/download/) | [CoreOS Portal](https://getfedora.org/coreos/download/) |

Decompress CoreOS before import (`[NON-ROOT]`):

```bash
xz -d fedora-coreos-45.20261030.3.1-qemu.x86_64.qcow2.xz
```
