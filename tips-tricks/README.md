# Tips & Tricks (OS Inheritance Hierarchy)

Dedicated field notes, kernel/OS tuning, shortcuts, and non-obvious platform quirks organized strictly by **OS -> Family -> Derivative** inheritance.

[← Home](../README.md) | [OS Images Catalog](../images/README.md) | [Scripts](../scripts/README.md)

## Inheritance Model

Every derivative inherits all base rules, commands, and workflows from its parent OS/family and documents **only its own overrides and additions**.

```mermaid
flowchart TD
    Root["Tips & Tricks Root"] --> Linux["linux/ (systemd, sysctl, SSH, containers, LVM/ZFS)"]
    Root --> Win["windows/ (PS7, Terminal, OpenSSH, NRPT)"]
    Root --> Mac["macos/ (launchd, APFS, pf, scutil)"]
    Root --> And["android/ (ADB, scrcpy, dumpsys, CGNAT)"]

    Linux --> Deb["linux/debian/ (APT, dpkg)"]
    Deb --> Ubu["ubuntu.md (Netplan, needrestart)"]
    Deb --> Pve["proxmox.md (ifupdown2, LACP, pve)"]

    Linux --> RH["linux/redhat/ (DNF, SELinux, firewalld)"]
    RH --> RHEL["rhel.md"]
    RH --> Rocky["rocky-alma.md"]
    RH --> Fed["fedora.md (dnf5)"]

    Linux --> Arch["linux/arch/ (pacman, mkinitcpio, zram)"]
    Arch --> Cachy["cachyos.md"]
    Arch --> EOS["endeavouros.md"]

    Linux --> Alp["linux/alpine/ (musl, apk, OpenRC, lbu)"]

    Linux --> SUSE["linux/suse/ (zypper, snapper, Btrfs)"]
    SUSE --> Leap["leap.md"]
    SUSE --> TW["tumbleweed.md"]
    SUSE --> Micro["microos.md"]
```

## Quick Navigation by OS & Derivative

| OS / Parent | Base Guide (Inherited) | Derivatives / Children |
| --- | --- | --- |
| **Linux** | [linux/README.md](linux/README.md) | `debian/`, `redhat/`, `arch/`, `alpine/`, `suse/` |
| **↳ Debian** | [linux/debian/README.md](linux/debian/README.md) | [Ubuntu](linux/debian/ubuntu.md), [Proxmox VE](linux/debian/proxmox.md) |
| **↳ Red Hat** | [linux/redhat/README.md](linux/redhat/README.md) | [RHEL](linux/redhat/rhel.md), [Rocky & AlmaLinux](linux/redhat/rocky-alma.md), [Fedora](linux/redhat/fedora.md) |
| **↳ Arch** | [linux/arch/README.md](linux/arch/README.md) | [CachyOS](linux/arch/cachyos.md), [EndeavourOS](linux/arch/endeavouros.md) |
| **↳ Alpine** | [linux/alpine/README.md](linux/alpine/README.md) | Minimal VMs, routers, diskless `lbu`, OCI containers |
| **↳ openSUSE** | [linux/suse/README.md](linux/suse/README.md) | [Leap](linux/suse/leap.md), [Tumbleweed](linux/suse/tumbleweed.md), [MicroOS](linux/suse/microos.md) |
| **Windows** | [windows/README.md](windows/README.md) | [Windows Server](windows/server.md), [Workstation](windows/workstation.md), [WSL2](windows/wsl2.md) |
| **macOS** | [macos/README.md](macos/README.md) | [Apple Silicon](macos/apple-silicon.md), [Intel](macos/intel.md), [Mac Server](macos/mac-server.md) |
| **Android** | [android/README.md](android/README.md) | [ADB & Fastboot](android/adb-fastboot.md), [Termux](android/termux.md), [Root & Shizuku](android/root-shizuku.md) |
