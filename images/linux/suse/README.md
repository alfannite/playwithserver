# openSUSE Family Images (Leap, Tumbleweed & MicroOS)

> **Inherits from:** [Linux Base Image Rules](../README.md)

Official installation ISOs, `cloud-init` Minimal-VM `qcow2` images, and Ignition/Combustion `MicroOS` `qcow2` container-host appliances.

[← Linux Images](../README.md) | [SUSE Hub](../../../linux/suse/README.md) | [Home](../../../README.md)

## Official Downloads

| Edition / Release | Provisioner | User | `x86_64` Direct File | `aarch64` Direct File | Portal / Directory |
| --- | --- | --- | --- | --- | --- |
| **openSUSE Tumbleweed** | NET Installer ISO | Custom | [openSUSE-Tumbleweed-NET-x86_64-Current.iso](https://download.opensuse.org/tumbleweed/iso/openSUSE-Tumbleweed-NET-x86_64-Current.iso) | [NET-aarch64-Current.iso](https://download.opensuse.org/ports/aarch64/tumbleweed/iso/openSUSE-Tumbleweed-NET-aarch64-Current.iso) | [Tumbleweed](https://get.opensuse.org/tumbleweed/) |
| **openSUSE Tumbleweed** | `cloud-init` (`qcow2`) | `opensuse` | [qcow2](https://download.opensuse.org/tumbleweed/appliances/openSUSE-Tumbleweed-Minimal-VM.x86_64-Cloud.qcow2) | [qcow2](https://download.opensuse.org/ports/aarch64/tumbleweed/appliances/openSUSE-Tumbleweed-Minimal-VM.aarch64-Cloud.qcow2) | [Appliances](https://download.opensuse.org/tumbleweed/appliances/) |
| **openSUSE Leap 15.6** | NET / DVD ISO | Custom | [NET-x86_64-Media.iso](https://download.opensuse.org/distribution/leap/15.6/iso/openSUSE-Leap-15.6-NET-x86_64-Media.iso) · [DVD-x86_64-Media.iso](https://download.opensuse.org/distribution/leap/15.6/iso/openSUSE-Leap-15.6-DVD-x86_64-Media.iso) | [DVD-aarch64-Current.iso](https://download.opensuse.org/distribution/leap/15.6/iso/openSUSE-Leap-15.6-DVD-aarch64-Current.iso) | [Leap](https://get.opensuse.org/leap/) |
| **openSUSE Leap 15.6** | `cloud-init` (`qcow2`) | `opensuse` | [qcow2](https://download.opensuse.org/distribution/leap/15.6/appliances/openSUSE-Leap-15.6-Minimal-VM.x86_64-Cloud.qcow2) | [qcow2](https://download.opensuse.org/distribution/leap/15.6/appliances/openSUSE-Leap-15.6-Minimal-VM.aarch64-Cloud.qcow2) | [Appliances](https://download.opensuse.org/distribution/leap/15.6/appliances/) |
| **openSUSE MicroOS** | Self-Install DVD ISO | Custom | [openSUSE-MicroOS-DVD-x86_64-Current.iso](https://download.opensuse.org/tumbleweed/iso/openSUSE-MicroOS-DVD-x86_64-Current.iso) | [DVD-aarch64-Current.iso](https://download.opensuse.org/ports/aarch64/tumbleweed/iso/openSUSE-MicroOS-DVD-aarch64-Current.iso) | [MicroOS](https://get.opensuse.org/microos/) |
| **openSUSE MicroOS** | `Ignition` / `Combustion` (`qcow2`) | `root` | [qcow2](https://download.opensuse.org/tumbleweed/appliances/openSUSE-MicroOS.x86_64-ContainerHost-OpenStack-Cloud.qcow2) | [qcow2](https://download.opensuse.org/ports/aarch64/tumbleweed/appliances/openSUSE-MicroOS.aarch64-ContainerHost-OpenStack-Cloud.qcow2) | [Appliances](https://download.opensuse.org/tumbleweed/appliances/) |

> [!NOTE]
> MicroOS cloud/container images ship without a default password and expect SSH keys or user creation via **Combustion** (`/combustion/script` on a volume labeled `combustion`) or **Ignition** (`config.ign`).
