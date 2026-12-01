# Rocky Linux & AlmaLinux Tips & Tricks

> **Inherits from:** [Linux Base Tips & Tricks](../README.md) → [Red Hat Base Tips & Tricks](README.md)

Operational tips for RHEL rebuilds (Rocky Linux 9/10, AlmaLinux 9/10, CentOS Stream 9/10): CRB/EPEL activation, EL10 `x86-64-v3` CPU requirements in hypervisors, and Kubernetes node preparation.

[← Red Hat Tips & Tricks](README.md) | [Rocky & Alma Images](../../../images/linux/redhat/rocky-alma.md) | [Home](../../../README.md)

## Contents

- [EL10 x86-64-v3 Hypervisor CPU Requirement](#el10-x86-64-v3-hypervisor-cpu-requirement)
- [Fast CRB + EPEL Enablement](#fast-crb--epel-enablement)
- [Kubernetes / K3s Node Preparation](#kubernetes--k3s-node-preparation)

## EL10 x86-64-v3 Hypervisor CPU Requirement

Rocky Linux 10, AlmaLinux 10, and CentOS Stream 10 compile userland and kernel packages targeting the **`x86-64-v3`** microarchitecture (AVX/AVX2/BMI2).

> [!CAUTION]
> Default hypervisor CPU models like Proxmox `kvm64` or `x86-64-v2-AES` trigger an immediate kernel panic on EL10 boot. Always configure VM CPU type to **`host`** (single node) or **`x86-64-v3`** (heterogeneous cluster live migration).

Verify CPU microarchitecture support inside an existing EL9 guest before upgrading or cloning EL10 templates:

`[NON-ROOT]`
```bash
/lib64/ld-linux-x86-64.so.2 --help | grep -E 'supported|x86-64-v'
```

## Fast CRB + EPEL Enablement

`[ROOT]`
```bash
dnf install -y dnf-plugins-core
dnf config-manager --set-enabled crb
dnf install -y epel-release
dnf makecache
```

## Kubernetes / K3s Node Preparation

Use the repository's idempotent template and firewall scripts instead of manually disabling `firewalld` or SELinux:

`[ROOT]` `[REBOOT]`
```bash
sudo ./scripts/linux/rocky-k8s-template.sh --selinux-enforcing
sudo ./scripts/linux/firewalld-k8s-ports.sh --role worker --cni cilium
```

See [rocky-k8s-template.sh](../../../scripts/linux/rocky-k8s-template.sh) and [firewalld-k8s-ports.sh](../../../scripts/linux/firewalld-k8s-ports.sh).
