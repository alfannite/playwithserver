# Rocky Linux & AlmaLinux Images (ISO & Cloud-Init QCOW2)

> **Inherits from:** [Linux Base Image Rules](../README.md) → [Red Hat Base Image Rules](README.md)

Direct official ISO directories (`boot`, `minimal`, `dvd`) and `GenericCloud` `.qcow2` downloads for Rocky Linux 8/9/10 and AlmaLinux 8/9/10.

[← Red Hat Images](README.md) | [Rocky & Alma Tips & Tricks](../../../tips-tricks/linux/redhat/rocky-alma.md) | [Home](../../../README.md)

## Installer ISOs (Boot, Minimal, DVD — Direct Links)

| Distribution | Release | `x86_64` Direct ISOs | `aarch64` Direct ISO / Dir | Checksum Dir |
| --- | --- | --- | --- | --- |
| **Rocky Linux 10** | EL10 (`x86-64-v3`) | [boot.iso](https://download.rockylinux.org/pub/rocky/10/isos/x86_64/Rocky-10-latest-x86_64-boot.iso) · [minimal.iso](https://download.rockylinux.org/pub/rocky/10/isos/x86_64/Rocky-10-latest-x86_64-minimal.iso) · [dvd.iso](https://download.rockylinux.org/pub/rocky/10/isos/x86_64/Rocky-10-latest-x86_64-dvd.iso) | [boot.iso](https://download.rockylinux.org/pub/rocky/10/isos/aarch64/Rocky-10-latest-aarch64-boot.iso) | [10/isos/x86_64](https://download.rockylinux.org/pub/rocky/10/isos/x86_64/) |
| **Rocky Linux 9** | EL9 | [boot.iso](https://download.rockylinux.org/pub/rocky/9/isos/x86_64/Rocky-9-latest-x86_64-boot.iso) · [minimal.iso](https://download.rockylinux.org/pub/rocky/9/isos/x86_64/Rocky-9-latest-x86_64-minimal.iso) · [dvd.iso](https://download.rockylinux.org/pub/rocky/9/isos/x86_64/Rocky-9-latest-x86_64-dvd.iso) | [9/isos/aarch64](https://download.rockylinux.org/pub/rocky/9/isos/aarch64/) | [9/isos/x86_64](https://download.rockylinux.org/pub/rocky/9/isos/x86_64/) |
| **AlmaLinux 10** | EL10 (`x86-64-v3`) | [boot.iso](https://repo.almalinux.org/almalinux/10/isos/x86_64/AlmaLinux-10-latest-x86_64-boot.iso) · [minimal.iso](https://repo.almalinux.org/almalinux/10/isos/x86_64/AlmaLinux-10-latest-x86_64-minimal.iso) · [dvd.iso](https://repo.almalinux.org/almalinux/10/isos/x86_64/AlmaLinux-10-latest-x86_64-dvd.iso) | [boot.iso](https://repo.almalinux.org/almalinux/10/isos/aarch64/AlmaLinux-10-latest-aarch64-boot.iso) | [10/isos/x86_64](https://repo.almalinux.org/almalinux/10/isos/x86_64/) |
| **AlmaLinux 9** | EL9 | [boot.iso](https://repo.almalinux.org/almalinux/9/isos/x86_64/AlmaLinux-9-latest-x86_64-boot.iso) · [minimal.iso](https://repo.almalinux.org/almalinux/9/isos/x86_64/AlmaLinux-9-latest-x86_64-minimal.iso) · [dvd.iso](https://repo.almalinux.org/almalinux/9/isos/x86_64/AlmaLinux-9-latest-x86_64-dvd.iso) | [boot.iso](https://repo.almalinux.org/almalinux/9/isos/aarch64/AlmaLinux-9-latest-aarch64-boot.iso) | [9/isos/x86_64](https://repo.almalinux.org/almalinux/9/isos/x86_64/) |

*(Use the `CHECKSUM` and `CHECKSUM.asc` files inside each directory to verify downloads.)*

## Cloud-Init Images (GenericCloud qcow2)

| OS / Release | User | `x86_64` | `aarch64` | Checksums / Index |
| --- | --- | --- | --- | --- |
| **Rocky Linux 10** `GenericCloud` | `rocky` | [qcow2](https://dl.rockylinux.org/pub/rocky/10/images/x86_64/Rocky-10-GenericCloud-Base.latest.x86_64.qcow2) | [qcow2](https://dl.rockylinux.org/pub/rocky/10/images/aarch64/Rocky-10-GenericCloud-Base.latest.aarch64.qcow2) | [Index](https://dl.rockylinux.org/pub/rocky/10/images/x86_64/) |
| **Rocky Linux 9** `GenericCloud` | `rocky` | [qcow2](https://dl.rockylinux.org/pub/rocky/9/images/x86_64/Rocky-9-GenericCloud-Base.latest.x86_64.qcow2) | [qcow2](https://dl.rockylinux.org/pub/rocky/9/images/aarch64/Rocky-9-GenericCloud-Base.latest.aarch64.qcow2) | [CHECKSUM](https://dl.rockylinux.org/pub/rocky/9/images/x86_64/CHECKSUM) |
| **Rocky Linux 8** `GenericCloud` | `rocky` | [qcow2](https://dl.rockylinux.org/pub/rocky/8/images/x86_64/Rocky-8-GenericCloud-Base.latest.x86_64.qcow2) | [qcow2](https://dl.rockylinux.org/pub/rocky/8/images/aarch64/Rocky-8-GenericCloud-Base.latest.aarch64.qcow2) | [Index](https://dl.rockylinux.org/pub/rocky/8/images/x86_64/) |
| **AlmaLinux 10** `GenericCloud` | `almalinux` | [qcow2](https://repo.almalinux.org/almalinux/10/cloud/x86_64/images/AlmaLinux-10-GenericCloud-latest.x86_64.qcow2) | [qcow2](https://repo.almalinux.org/almalinux/10/cloud/aarch64/images/AlmaLinux-10-GenericCloud-latest.aarch64.qcow2) | [Index](https://repo.almalinux.org/almalinux/10/cloud/x86_64/images/) |
| **AlmaLinux 9** `GenericCloud` | `almalinux` | [qcow2](https://repo.almalinux.org/almalinux/9/cloud/x86_64/images/AlmaLinux-9-GenericCloud-latest.x86_64.qcow2) | [qcow2](https://repo.almalinux.org/almalinux/9/cloud/aarch64/images/AlmaLinux-9-GenericCloud-latest.aarch64.qcow2) | [CHECKSUM](https://repo.almalinux.org/almalinux/9/cloud/x86_64/images/CHECKSUM) |
| **AlmaLinux 8** `GenericCloud` | `almalinux` | [qcow2](https://repo.almalinux.org/almalinux/8/cloud/x86_64/images/AlmaLinux-8-GenericCloud-latest.x86_64.qcow2) | [qcow2](https://repo.almalinux.org/almalinux/8/cloud/aarch64/images/AlmaLinux-8-GenericCloud-latest.aarch64.qcow2) | [Index](https://repo.almalinux.org/almalinux/8/cloud/x86_64/images/) |

> [!WARNING]
> Switch hypervisor CPU Type to `host` or `x86-64-v3` before booting **Rocky 10** or **AlmaLinux 10** cloud/ISO images.
