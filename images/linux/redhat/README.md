# Red Hat / Enterprise Linux Base Image Rules

> **Inherits from:** [Linux Base Image Rules](../README.md)  
> **Inherited by:** [RHEL](rhel.md) | [Rocky & AlmaLinux](rocky-alma.md) | [Fedora](fedora.md) | [CentOS Stream / Oracle / AL2023](centos-oracle-al2023.md)

Shared deployment requirements for Red Hat Enterprise Linux derivatives: Boot/Minimal/DVD ISO differences, EL10 `x86-64-v3` hypervisor CPU baseline, SELinux first-boot relabeling, and Kickstart/Cloud-Init patterns.

[← Linux Images](../README.md) | [Red Hat Hub](../../../linux/redhat/README.md) | [Home](../../../README.md)

## ISO Variant Comparison (EL Family)

| Variant | Size Profile | Network Needed? | Best Use Case |
| --- | --- | --- | --- |
| `boot.iso` (NetInstall) | ~800 MB–1 GB | Yes (BaseOS/AppStream URL) | Minimal footprint installs fetching newest point-release RPMs |
| `minimal.iso` | ~1.5–2.2 GB | No | Offline minimal headless server installs |
| `dvd.iso` | ~10–12 GB | No | Air-gapped installs needing full local BaseOS + AppStream repos |
| `GenericCloud` `.qcow2` | ~600 MB–1.2 GB | Optional (`cloud-init`) | Instant Proxmox/KVM/OpenStack VMs without manual installer |

## Critical Shared Requirements

> [!CAUTION]
> **EL10 (`RHEL 10`, `Rocky 10`, `AlmaLinux 10`, `CentOS Stream 10`) requires `x86-64-v3` CPU instructions.** Hypervisors defaulting to `kvm64` or `x86-64-v2-AES` (including Proxmox VE defaults) will kernel panic on boot unless VM CPU Type is set to `host` or `x86-64-v3`.

- **SELinux after `virt-customize`:** When injecting files or editing `/etc/ssh` or `/etc/systemd` offline via `virt-customize` on EL images, pass `--selinux-relabel` (or verify `restorecon` on boot) so SELinux Enforcing does not deny access to modified configs.
- **Root filesystem:** Most EL cloud images format `/` with **XFS** (which can grow online via `xfs_growfs`, but cannot shrink offline).
