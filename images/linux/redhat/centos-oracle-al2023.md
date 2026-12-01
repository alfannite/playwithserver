# CentOS Stream, Oracle Linux & Amazon Linux 2023 Images

> **Inherits from:** [Linux Base Image Rules](../README.md) → [Red Hat Base Image Rules](README.md)

Official ISO mirrors and `qcow2` cloud/KVM images for CentOS Stream 9/10, Oracle Linux 9/10, and Amazon Linux 2023.

[← Red Hat Images](README.md) | [Red Hat Hub](../../../linux/redhat/README.md) | [Home](../../../README.md)

## Installer ISOs

| Distribution | Release | `x86_64` ISO Directory | `aarch64` ISO Directory |
| --- | --- | --- | --- |
| **CentOS Stream 10** | EL10 (`x86-64-v3`) | [mirror.stream.centos.org/10-stream/BaseOS/x86_64/iso/](https://mirror.stream.centos.org/10-stream/BaseOS/x86_64/iso/) | [10-stream/BaseOS/aarch64/iso/](https://mirror.stream.centos.org/10-stream/BaseOS/aarch64/iso/) |
| **CentOS Stream 9** | EL9 | [mirror.stream.centos.org/9-stream/BaseOS/x86_64/iso/](https://mirror.stream.centos.org/9-stream/BaseOS/x86_64/iso/) | [9-stream/BaseOS/aarch64/iso/](https://mirror.stream.centos.org/9-stream/BaseOS/aarch64/iso/) |
| **Oracle Linux 9 / 10** | Full & UEK ISOs | [Oracle Linux ISOs Portal](https://www.oracle.com/linux/downloads/oracle-linux-isos.html) | [yum.oracle.com](https://yum.oracle.com/) |

## Cloud-Init & KVM Disk Images (qcow2)

| OS / Release | User | `x86_64` | `aarch64` | Index |
| --- | --- | --- | --- | --- |
| **CentOS Stream 10** | `cloud-user` | [qcow2](https://cloud.centos.org/centos/10-stream/x86_64/images/CentOS-Stream-GenericCloud-10-latest.x86_64.qcow2) | [qcow2](https://cloud.centos.org/centos/10-stream/aarch64/images/CentOS-Stream-GenericCloud-10-latest.aarch64.qcow2) | [Index](https://cloud.centos.org/centos/10-stream/x86_64/images/) |
| **CentOS Stream 9** | `cloud-user` | [qcow2](https://cloud.centos.org/centos/9-stream/x86_64/images/CentOS-Stream-GenericCloud-9-latest.x86_64.qcow2) | [qcow2](https://cloud.centos.org/centos/9-stream/aarch64/images/CentOS-Stream-GenericCloud-9-latest.aarch64.qcow2) | [Index](https://cloud.centos.org/centos/9-stream/x86_64/images/) |
| **Oracle Linux 10** | `cloud-user` | [qcow2](https://yum.oracle.com/templates/OracleLinux/OL10/u1/x86_64/OL10U1_x86_64-kvm-b291.qcow2) | [Templates](https://yum.oracle.com/oracle-linux-templates.html) | [Oracle Templates](https://yum.oracle.com/oracle-linux-templates.html) |
| **Oracle Linux 9** | `cloud-user` | [qcow2](https://yum.oracle.com/templates/OracleLinux/OL9/u8/x86_64/OL9U8_x86_64-kvm-b293.qcow2) | [qcow2](https://yum.oracle.com/templates/OracleLinux/OL9/u8/aarch64/OL9U8_aarch64-kvm-cloud-b182.qcow2) | [Oracle Templates](https://yum.oracle.com/oracle-linux-templates.html) |
| **Amazon Linux 2023** (KVM) | `ec2-user` | [qcow2](https://cdn.amazonlinux.com/al2023/os-images/latest/kvm/al2023-kvm-2023.12.20261120.0-kernel-6.1-x86_64.xfs.gpt.qcow2) | [qcow2](https://cdn.amazonlinux.com/al2023/os-images/latest/kvm-arm64/al2023-kvm-2023.12.20261120.0-kernel-6.1-arm64.xfs.gpt.qcow2) | [AL2023 Dir](https://cdn.amazonlinux.com/al2023/os-images/latest/kvm/) |
