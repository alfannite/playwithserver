# Windows Images (ISO, Eval VHD, VirtIO & WSL2)

> **Inherits from:** [Images Catalog Root](../README.md)

Official sources for Windows Server 2019/2022/2025 Evaluation ISOs and VHDs, Cloudbase-Init (Windows cloud-init equivalent), KVM/Proxmox `virtio-win.iso` drivers, Windows 11 installation ISOs, and WSL2 distributions.

[← Images Catalog](../README.md) | [Windows Hub](../../windows/README.md) | [Home](../../README.md)

## Official Downloads & Equivalency Matrix

| Edition / Component | Format | Cloud-Init / Provisioning | Official Source / URL |
| --- | --- | --- | --- |
| **Windows Server 2025** | Evaluation ISO & VHD | [Cloudbase-Init MSI](https://cloudbase.it/downloads/CloudbaseInitSetup_Stable_x64.msi) + Unattend XML | [Microsoft Evaluation Center (Server 2025)](https://www.microsoft.com/en-us/evalcenter/evaluate-windows-server-2025) |
| **Windows Server 2022 / 2019** | Evaluation ISO & VHD | [Cloudbase-Init](https://cloudbase.it/cloudbase-init/) | [Microsoft Evaluation Center](https://www.microsoft.com/en-us/evalcenter) |
| **Windows 11** (`x64`) | Multi-edition ISO | `autounattend.xml` | [microsoft.com/software-download/windows11](https://www.microsoft.com/software-download/windows11) |
| **VirtIO Drivers (Stable)** | Driver ISO (`virtio-win.iso`) | Required for KVM/Proxmox SCSI & NIC | [stable-virtio/virtio-win.iso](https://fedorapeople.org/groups/virt/virtio-win/direct-downloads/stable-virtio/virtio-win.iso) |
| **Cloudbase-Init Installer** | MSI (`x64`) | Windows `cloud-init` guest provisioning | [CloudbaseInitSetup_Stable_x64.msi](https://cloudbase.it/downloads/CloudbaseInitSetup_Stable_x64.msi) |
| **VirtIO Drivers (Latest)** | Driver ISO & Archive | Guest Agent (`qemu-ga-x86_64.msi`) | [VirtIO Direct Downloads](https://fedorapeople.org/groups/virt/virtio-win/direct-downloads/) |
| **WSL2 Distributions** | Store / RootFS | `wsl --install -d <Distro>` | `wsl --list --online` / Microsoft Store |

## Proxmox / KVM Windows VM Provisioning Tips

1. Attach **two virtual CD-ROM drives**: the Windows `.iso` on `ide0` and `virtio-win.iso` on `ide1`.
2. Attach the system disk on **VirtIO SCSI** (`scsi0` with `discard=on,iothread=1`) and NIC as **VirtIO**.
3. During Windows Setup ("Where do you want to install Windows?"), click **Load driver** -> browse `virtio-win.iso` -> `amd64\2k25` (or `w11`) -> install `vioscsi` + `NetKVM` + `Balloon`.
4. After setup completes, run `virtio-win-guest-tools.exe` from `virtio-win.iso` so Proxmox/KVM receives IP telemetry and clean ACPI shutdowns.
5. For automated templates, install [Cloudbase-Init](https://cloudbase.it/cloudbase-init/) and generalize with `sysprep /generalize /oobe /shutdown`.
