# openSUSE Family Images (Leap, Tumbleweed & MicroOS)

> **Inherits from:** [Linux Base Image Rules](../README.md)

Official installation ISOs, `cloud-init` Minimal-VM `qcow2` images, and Ignition/Combustion `MicroOS` `qcow2` container-host appliances.

[← Linux Images](../README.md) | [SUSE Hub](../../../linux/suse/README.md) | [Home](../../../README.md)

## Official Downloads

| Edition / Release | Provisioner | User | `x86_64` | `aarch64` | Portal / Directory |
| --- | --- | --- | --- | --- | --- |
| **openSUSE Tumbleweed** | ISO (DVD / Net) | Custom | [get.opensuse.org/tumbleweed](https://get.opensuse.org/tumbleweed/) | [get.opensuse.org/tumbleweed](https://get.opensuse.org/tumbleweed/) | [Tumbleweed](https://get.opensuse.org/tumbleweed/) |
| **openSUSE Tumbleweed** | `cloud-init` (`qcow2`) | `opensuse` | [qcow2](https://download.opensuse.org/tumbleweed/appliances/openSUSE-Tumbleweed-Minimal-VM.x86_64-Cloud.qcow2) | [qcow2](https://download.opensuse.org/ports/aarch64/tumbleweed/appliances/openSUSE-Tumbleweed-Minimal-VM.aarch64-Cloud.qcow2) | [Appliances](https://download.opensuse.org/tumbleweed/appliances/) |
| **openSUSE Leap 15.6** | ISO (DVD / Net) | Custom | [get.opensuse.org/leap](https://get.opensuse.org/leap/) | [get.opensuse.org/leap](https://get.opensuse.org/leap/) | [Leap](https://get.opensuse.org/leap/) |
| **openSUSE Leap 15.6** | `cloud-init` (`qcow2`) | `opensuse` | [qcow2](https://download.opensuse.org/distribution/leap/15.6/appliances/openSUSE-Leap-15.6-Minimal-VM.x86_64-Cloud.qcow2) | [qcow2](https://download.opensuse.org/distribution/leap/15.6/appliances/openSUSE-Leap-15.6-Minimal-VM.aarch64-Cloud.qcow2) | [Appliances](https://download.opensuse.org/distribution/leap/15.6/appliances/) |
| **openSUSE MicroOS** | ISO (Self-Install) | Custom | [get.opensuse.org/microos](https://get.opensuse.org/microos/) | [get.opensuse.org/microos](https://get.opensuse.org/microos/) | [MicroOS](https://get.opensuse.org/microos/) |
| **openSUSE MicroOS** | `Ignition` / `Combustion` (`qcow2`) | `root` | [qcow2](https://download.opensuse.org/tumbleweed/appliances/openSUSE-MicroOS.x86_64-ContainerHost-OpenStack-Cloud.qcow2) | [qcow2](https://download.opensuse.org/ports/aarch64/tumbleweed/appliances/openSUSE-MicroOS.aarch64-ContainerHost-OpenStack-Cloud.qcow2) | [Appliances](https://download.opensuse.org/tumbleweed/appliances/) |

> [!NOTE]
> MicroOS cloud/container images ship without a default password and expect SSH keys or user creation via **Combustion** (`/combustion/script` on a volume labeled `combustion`) or **Ignition** (`config.ign`).
