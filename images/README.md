# OS Images Catalog (ISO, Cloud-Init, QCOW2 & VM Formats)

Verified download portals and **direct official download URLs** across **ISO**, **Cloud-Init / Ignition (`qcow2`, `img`, `raw.xz`)**, **VHD/VHDX**, **IPSW/Tart OCI**, and **GSI/APK** formats—organized by **OS -> Family -> Derivative** inheritance.

> [!TIP]
> **Interactive Downloader (Direct Save to Local Folder + Auto `wget` / Windows Terminal Copy):**  
> Open the [Interactive OS Images Downloader](https://alfannite.github.io/playwithserver/) (GitHub Pages `/docs`), or run locally with full zero-CORS folder saving via `.\scripts\images-portal.ps1` (Windows) or `./scripts/images-portal.sh` (Linux/macOS).

[← Home](../README.md) | [Interactive Downloader Portal](../docs/index.html) | [Tips & Tricks](../tips-tricks/README.md) | [Scripts](../scripts/README.md)

## Inheritance Model

```mermaid
flowchart TD
    Root["Images Catalog Root (Formats & Checksums)"] --> Linux["linux/ (Cloud-Init, Proxmox qm, KVM virt-install, sysprep)"]
    Root --> BSD["bsd/ (FreeBSD 15.0 ISO & ZFS/UFS qcow2)"]
    Root --> Win["windows/ (Eval ISO, VHD, Cloudbase-Init, virtio-win.iso, WSL2)"]
    Root --> Mac["macos/ (Tart OCI, IPSW, Full Installer, UTM)"]
    Root --> And["android/ (GSI, AVD, Pixel Factory Images, Termux APKs)"]

    Linux --> Deb["linux/debian/ (ISO + genericcloud qcow2)"]
    Deb --> Ubu["ubuntu.md (Server ISO + Minimal/Server img)"]
    Deb --> Pve["proxmox.md (PVE/PBS ISO + Proxmox UI Guide)"]
    Deb --> Kali["kali.md (Installer ISO + genericcloud tar.xz)"]

    Linux --> RH["linux/redhat/ (Kickstart ISO + EL10 x86-64-v3)"]
    RH --> RHEL["rhel.md"]
    RH --> Rocky["rocky-alma.md"]
    RH --> Fed["fedora.md (Server ISO, Cloud qcow2, CoreOS)"]
    RH --> Ent["centos-oracle-al2023.md"]

    Linux --> Arch["linux/arch/ (Arch ISO + cloudimg, EndeavourOS, CachyOS)"]
    Linux --> Alp["linux/alpine/ (Standard/Virt ISO + UEFI/BIOS qcow2)"]
    Linux --> SUSE["linux/suse/ (Leap, Tumbleweed, MicroOS)"]
    Linux --> Spec["specialized.md (Flatcar, Talos, Gentoo, OpenWrt)"]
```

## Quick Navigation by OS & Derivative

| OS / Parent | Scope & Formats | Guide |
| --- | --- | --- |
| **Linux Base** | Cloud-Init pipeline, Proxmox `qm` 60s recipe, KVM `virt-install`, `virt-customize`, checksums | [linux/README.md](linux/README.md) |
| **↳ Debian** | Debian 11/12/13 Netinst/DVD ISO + `genericcloud` / `generic` / `nocloud` `qcow2` | [linux/debian/README.md](linux/debian/README.md) |
| **↳ Ubuntu** | Ubuntu 22.04.5/24.04.5/26.04.1 Server ISO + `.img` (`qcow2`) + Minimal cloud images | [linux/debian/ubuntu.md](linux/debian/ubuntu.md) |
| **↳ Proxmox VE** | Proxmox VE 9.3/8.4 & PBS 4.2 direct ISOs + Proxmox Cloud-Init setup tips | [linux/debian/proxmox.md](linux/debian/proxmox.md) |
| **↳ Kali Linux** | Kali 2026.3 Installer/Netinst ISO + Cloud `genericcloud` `.tar.xz` | [linux/debian/kali.md](linux/debian/kali.md) |
| **↳ Red Hat Base** | EL Kickstart/ISO & GenericCloud rules + EL10 `x86-64-v3` CPU requirement | [linux/redhat/README.md](linux/redhat/README.md) |
| **↳ RHEL** | RHEL 9/10 Binary DVD/Boot ISO + KVM Guest `qcow2` | [linux/redhat/rhel.md](linux/redhat/rhel.md) |
| **↳ Rocky & Alma** | Rocky 8/9/10 & AlmaLinux 8/9/10 Boot/Minimal/DVD ISO + `GenericCloud` `qcow2` | [linux/redhat/rocky-alma.md](linux/redhat/rocky-alma.md) |
| **↳ Fedora** | Fedora 45 Server ISO + Fedora Cloud 44/45 `qcow2` + CoreOS 45 Ignition `qcow2.xz`/ISO | [linux/redhat/fedora.md](linux/redhat/fedora.md) |
| **↳ CentOS / Oracle / AL2023** | CentOS Stream 9/10, Oracle Linux 9/10, Amazon Linux 2023 ISOs & `qcow2` | [linux/redhat/centos-oracle-al2023.md](linux/redhat/centos-oracle-al2023.md) |
| **↳ Arch Family** | Arch Linux ISO + `cloudimg.qcow2`, CachyOS ISO, EndeavourOS ISO | [linux/arch/README.md](linux/arch/README.md) |
| **↳ Alpine Linux** | Alpine 3.24.4 Standard/Virt ISO + UEFI/BIOS `qcow2` + Mini Rootfs | [linux/alpine/README.md](linux/alpine/README.md) |
| **↳ openSUSE Family** | Leap 15.6, Tumbleweed, & MicroOS ISOs + Cloud/Ignition `qcow2` | [linux/suse/README.md](linux/suse/README.md) |
| **↳ Specialized Linux** | Flatcar (`iso`/`img.bz2`), Talos v1.14.7 (`iso`/`raw.xz`), Gentoo (`iso`/`qcow2`), OpenWrt 25.12.6 (`img.gz`) | [linux/specialized.md](linux/specialized.md) |
| **BSD** | FreeBSD 15.0-RELEASE DVD/Memstick ISO + ZFS/UFS `qcow2.xz` | [bsd/README.md](bsd/README.md) |
| **Windows** | Windows Server Eval ISO & VHD + Cloudbase-Init, `virtio-win.iso`, Win11 ISO, WSL2 | [windows/README.md](windows/README.md) |
| **macOS** | Apple Silicon Tart OCI images, IPSW restore images, `softwareupdate`, UTM | [macos/README.md](macos/README.md) |
| **Android** | Generic System Images (GSI), AVD images, Pixel Factory Images, Termux APKs | [android/README.md](android/README.md) |

## Image Format Reference Matrix

| Format | Type | Best For | Decompress / Prep Command |
| --- | --- | --- | --- |
| `.iso` | Bootable Optical Installer | Bare-metal USB, Proxmox/KVM manual or Kickstart/Preseed install | Verify checksum, mount directly as virtual CD-ROM |
| `.qcow2` | QEMU Copy-On-Write Disk | Proxmox VE (`qm importdisk`), KVM/libvirt (`virt-install --import`) | Use directly; check with `qemu-img info <file>` |
| `.img` (Ubuntu) | QCOW2 disguised as `.img` | Ubuntu cloud-init deployments | `qemu-img info <file>` confirms `file format: qcow2` |
| `.qcow2.xz` / `.raw.xz` | XZ-compressed disk | Fedora CoreOS, FreeBSD, Talos Linux | `xz -d <file.xz>` before import |
| `.img.bz2` / `.img.gz` | Bzip2 / Gzip raw disk | Flatcar Linux (`.bz2`), OpenWrt (`.gz`) | `bzip2 -d <file.bz2>` / `gzip -d <file.gz>` |
| `.tar.xz` / `.tar.gz` | Archive / RootFS tarball | Kali cloud (`disk.raw`), Alpine Mini RootFS, WSL `--import` | `tar -xf <archive>` |
| `.vhd` / `.vhdx` | Microsoft Virtual Hard Disk | Hyper-V, Windows Eval VHD + Cloudbase-Init | Attach directly in Hyper-V or convert via `qemu-img convert` |
| `.ipsw` / Tart OCI | Apple Silicon Firmware / VM | macOS VMs on Apple Silicon (`Virtualization.framework`) | `tart clone <oci>` or `tart create --from-ipsw=<ipsw>` |
