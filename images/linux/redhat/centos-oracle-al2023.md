# CentOS Stream, Oracle Linux & Amazon Linux 2023 Images

> **Inherits from:** [Linux Base Image Rules](../README.md) → [Red Hat Base Image Rules](README.md)

Official ISO mirrors and `qcow2` cloud/KVM images for CentOS Stream 9/10, Oracle Linux 9/10, and Amazon Linux 2023.

[← Red Hat Images](README.md) | [Red Hat Hub](../../../linux/redhat/README.md) | [Home](../../../README.md)

## Installer ISOs

| Distribution | Release | `x86_64` Direct ISO | `aarch64` Direct ISO | Directory / Portal |
| --- | --- | --- | --- | --- |
| **CentOS Stream 10** | EL10 (`x86-64-v3`) | [boot.iso](https://mirror.stream.centos.org/10-stream/BaseOS/x86_64/iso/CentOS-Stream-10-latest-x86_64-boot.iso) | [boot.iso](https://mirror.stream.centos.org/10-stream/BaseOS/aarch64/iso/CentOS-Stream-10-latest-aarch64-boot.iso) | [10-stream/iso/](https://mirror.stream.centos.org/10-stream/BaseOS/x86_64/iso/) |
| **CentOS Stream 9** | EL9 | [boot.iso](https://mirror.stream.centos.org/9-stream/BaseOS/x86_64/iso/CentOS-Stream-9-latest-x86_64-boot.iso) | [boot.iso](https://mirror.stream.centos.org/9-stream/BaseOS/aarch64/iso/CentOS-Stream-9-latest-aarch64-boot.iso) | [9-stream/iso/](https://mirror.stream.centos.org/9-stream/BaseOS/x86_64/iso/) |
| **Oracle Linux 10 (U3)** | EL10 (`x86-64-v3`) | [boot.iso](https://yum.oracle.com/ISOS/OracleLinux/OL10/u3/x86_64/OracleLinux-R10-U3-x86_64-boot.iso) | [boot-uek.iso](https://yum.oracle.com/ISOS/OracleLinux/OL10/u3/aarch64/OracleLinux-R10-U3-aarch64-boot-uek.iso) | [yum.oracle.com ISOs](https://yum.oracle.com/oracle-linux-isos.html) |
| **Oracle Linux 9 (U9)** | EL9 | [boot.iso](https://yum.oracle.com/ISOS/OracleLinux/OL9/u9/x86_64/OracleLinux-R9-U9-x86_64-boot.iso) | [boot-uek.iso](https://yum.oracle.com/ISOS/OracleLinux/OL9/u9/aarch64/OracleLinux-R9-U9-aarch64-boot-uek.iso) | [yum.oracle.com ISOs](https://yum.oracle.com/oracle-linux-isos.html) |

## Cloud-Init & KVM Disk Images (qcow2)

| OS / Release | User | `x86_64` | `aarch64` | Index |
| --- | --- | --- | --- | --- |
| **CentOS Stream 10** | `cloud-user` | [qcow2](https://cloud.centos.org/centos/10-stream/x86_64/images/CentOS-Stream-GenericCloud-10-latest.x86_64.qcow2) | [qcow2](https://cloud.centos.org/centos/10-stream/aarch64/images/CentOS-Stream-GenericCloud-10-latest.aarch64.qcow2) | [Index](https://cloud.centos.org/centos/10-stream/x86_64/images/) |
| **CentOS Stream 9** | `cloud-user` | [qcow2](https://cloud.centos.org/centos/9-stream/x86_64/images/CentOS-Stream-GenericCloud-9-latest.x86_64.qcow2) | [qcow2](https://cloud.centos.org/centos/9-stream/aarch64/images/CentOS-Stream-GenericCloud-9-latest.aarch64.qcow2) | [Index](https://cloud.centos.org/centos/9-stream/x86_64/images/) |
| **Oracle Linux 10** | `cloud-user` | [qcow2](https://yum.oracle.com/templates/OracleLinux/OL10/u1/x86_64/OL10U1_x86_64-kvm-b291.qcow2) | [qcow2](https://yum.oracle.com/templates/OracleLinux/OL10/u1/aarch64/OL10U1_aarch64-kvm-cloud-b178.qcow2) | [Oracle Templates](https://yum.oracle.com/oracle-linux-templates.html) |
| **Oracle Linux 9** | `cloud-user` | [qcow2](https://yum.oracle.com/templates/OracleLinux/OL9/u8/x86_64/OL9U8_x86_64-kvm-b293.qcow2) | [qcow2](https://yum.oracle.com/templates/OracleLinux/OL9/u8/aarch64/OL9U8_aarch64-kvm-cloud-b182.qcow2) | [Oracle Templates](https://yum.oracle.com/oracle-linux-templates.html) |
| **Amazon Linux 2023** (KVM) | `ec2-user` | [qcow2](https://cdn.amazonlinux.com/al2023/os-images/latest/kvm/al2023-kvm-2023.12.20261127.0-kernel-6.1-x86_64.xfs.gpt.qcow2) | [qcow2](https://cdn.amazonlinux.com/al2023/os-images/latest/kvm-arm64/al2023-kvm-2023.12.20261127.0-kernel-6.1-arm64.xfs.gpt.qcow2) | [AL2023 Dir](https://cdn.amazonlinux.com/al2023/os-images/latest/kvm/) |
