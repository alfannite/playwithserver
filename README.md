# playwithserver

Cross-platform infrastructure and systems administration field manual structured by **OS -> Family -> Derivative** inheritance across Linux, Windows, macOS, Android, dedicated `tips-tricks/`, `images/` (ISO & Cloud-Init QCOW2), and runnable `scripts/`.

[![Platforms](https://img.shields.io/badge/platforms-Linux%20%7C%20Windows%20%7C%20macOS%20%7C%20Android-2f4f4f?style=flat-square)](#quick-jump-by-platform)
[![License: MIT](https://img.shields.io/badge/license-MIT-blue?style=flat-square)](LICENSE)
[![PRs Welcome](https://img.shields.io/badge/PRs-welcome-brightgreen?style=flat-square)](CONTRIBUTING.md)

## Quick Jump by Platform

| Section | Hub | Hierarchy / Coverage |
| --- | --- | --- |
| **Linux** | [linux/README.md](linux/README.md) | `common/` -> `debian/` (Debian, Ubuntu, Proxmox), `redhat/` (RHEL, Rocky, Alma, Fedora), `arch/` (Arch, CachyOS, EndeavourOS), `alpine/`, `suse/` (Leap, Tumbleweed, MicroOS) |
| **Windows** | [windows/README.md](windows/README.md) | `server/` (2019–2025), `workstation/` (Win 10/11 Pro), `wsl2/` (inherits Windows + Linux) |
| **macOS** | [macos/README.md](macos/README.md) | `system-admin/` (`launchd`/`pmset`/APFS), `networking-security/` (`pfctl`/`scutil`/SIP), `mac-as-server/` (24/7 Mac Mini) |
| **Android** | [android/README.md](android/README.md) | `adb-fastboot/`, `termux-linux/` (inherits Android + Linux), `root-shizuku-ops/`, `mobile-networking/` |
| **Tips & Tricks** | [tips-tricks/README.md](tips-tricks/README.md) | Dedicated OS-inheriting tips & quirks (`linux/`, `windows/`, `macos/`, `android/` and all derivatives) |
| **OS Images** | [images/README.md](images/README.md) | Dedicated OS-inheriting catalog for `.iso`, `cloud-init`, `.qcow2`, `.img`, `.raw.xz`, `.vhd`, `.ipsw`, and GSI ([Interactive Downloader](https://alfannite.github.io/playwithserver/) / [docs/index.html](docs/index.html)) |
| **Scripts** | [scripts/README.md](scripts/README.md) | Runnable bootstrap, sysprep, Kubernetes firewall, WSL2 VHDX compaction, headless Mac, and Termux/ADB scripts |

## Quick Jump by Task

| Operational Task | Direct Reference |
| --- | --- |
| Download official ISO & Cloud-Init (`qcow2`/`img`/`raw`) images | [Interactive Downloader](https://alfannite.github.io/playwithserver/) · [images/README.md](images/README.md) · [Linux Images](images/linux/README.md) |
| Browse Tips & Tricks by OS -> Derivative | [tips-tricks/README.md](tips-tricks/README.md) · [Linux](tips-tricks/linux/README.md) · [Windows](tips-tricks/windows/README.md) · [macOS](tips-tricks/macos/README.md) · [Android](tips-tricks/android/README.md) |
| Build a clean Linux VM template (K8s/Proxmox/KVM) | [linux/common/01-bootstrap.md](linux/common/01-bootstrap.md), [rocky-k8s-template.sh](scripts/linux/rocky-k8s-template.sh), [linux-sysprep-template.sh](scripts/linux/linux-sysprep-template.sh) |
| Identify which process owns a listening port | [linux/common/04-troubleshooting.md](linux/common/04-troubleshooting.md), [windows/server/04-troubleshooting.md](windows/server/04-troubleshooting.md), [macos/networking-security/02-tools.md](macos/networking-security/02-tools.md) |
| Diagnose SELinux, AppArmor, or firewalld/ufw drops | [linux/redhat/04-troubleshooting.md](linux/redhat/04-troubleshooting.md), [linux/debian/04-troubleshooting.md](linux/debian/04-troubleshooting.md), [firewalld-k8s-ports.sh](scripts/linux/firewalld-k8s-ports.sh) |
| Recover full disks or compact bloated WSL2 `ext4.vhdx` | [linux/common/04-troubleshooting.md](linux/common/04-troubleshooting.md), [WSL2 Tips](tips-tricks/windows/wsl2.md), [wsl2-compact-vhdx.ps1](scripts/windows/wsl2-compact-vhdx.ps1) |
| Run 24/7 low-power spare hardware (Mac Mini / Android) | [Mac Server](macos/mac-as-server/01-bootstrap.md), [Termux Server](android/termux-linux/01-bootstrap.md), [Root/Shizuku Tips](tips-tricks/android/root-shizuku.md) |
| Harden SSH without losing access | [linux/common/ssh-mastery.md](linux/common/ssh-mastery.md), [linux/common/03-hardening.md](linux/common/03-hardening.md), [windows/server/03-hardening.md](windows/server/03-hardening.md) |
| Debug TLS, DNS, latency, or packet drops | [linux/common/networking-toolkit.md](linux/common/networking-toolkit.md), [android/mobile-networking/02-tools.md](android/mobile-networking/02-tools.md) |
| Expose services securely behind CGNAT / NAT | [linux/common/remote-access-mesh.md](linux/common/remote-access-mesh.md), [Termux Tips](tips-tricks/android/termux.md) |
| Manage Docker and Podman in production | [linux/common/containers-ops.md](linux/common/containers-ops.md), [macos/mac-as-server/02-tools.md](macos/mac-as-server/02-tools.md) |
| Recover unbootable Linux systems or roll back snapshots | [linux/arch/04-troubleshooting.md](linux/arch/04-troubleshooting.md), [linux/suse/04-troubleshooting.md](linux/suse/04-troubleshooting.md) |

## Repository Layout

Every `<os>/<variant>/` runbook directory uses a standardized four-file operational convention (`01`–`04`), while OS-inheriting **Tips & Tricks** and **OS Images** live in dedicated top-level trees:

| Path / File | Scope |
| --- | --- |
| `README.md` | Folder landing hub showing inheritance chain & child links |
| `01-bootstrap.md` | First-boot setup, repositories, base packages, time sync, drivers |
| `02-tools.md` | Categorized tool matrix, exact install commands, flags, edge cases |
| `03-hardening.md` | Production-safe security baselines preserving containers & SSH |
| `04-troubleshooting.md` | Symptom-to-diagnostic-to-fix tables and copy-paste one-liners |
| `tips-tricks/<os>/` | OS-inheriting tricks (`linux/debian`, `linux/redhat`, `windows/`, etc.) |
| `images/<os>/` | OS-inheriting `.iso`, `cloud-init`, `.qcow2`, `.img`, `.vhd`, `.ipsw`, GSI |

```text
playwithserver/
├── README.md, CONTRIBUTING.md, LICENSE
├── linux/
│   ├── common/    # Base Linux + SSH, net, containers, mesh
│   ├── debian/    # Debian -> Ubuntu, Proxmox VE
│   ├── redhat/    # RHEL -> Rocky, AlmaLinux, Fedora
│   ├── arch/      # Arch -> CachyOS, EndeavourOS
│   ├── alpine/    # Alpine Linux (OpenRC, musl, lbu)
│   └── suse/      # openSUSE Leap, Tumbleweed, MicroOS
├── windows/       # server, workstation, wsl2
├── macos/         # system-admin, networking, mac-as-server
├── android/       # adb-fastboot, termux, root-shizuku, net
├── tips-tricks/   # Dedicated OS -> derivative Tips & Tricks
├── images/        # Dedicated OS -> derivative ISO & Cloud
├── docs/          # GitHub Pages Interactive ISO Downloader UI
└── scripts/       # android/, linux/, macos/, windows/, portal
```

## Safety Tags Legend

| Tag | Meaning |
| --- | --- |
| `[ROOT]` | Requires `root`, `sudo`, Administrator PowerShell, or rooted Android shell (`su`) |
| `[NON-ROOT]` | Safe to run under a standard unprivileged user account |
| `[DESTRUCTIVE]` | Modifies partitions, wipes state, deletes data, drops network sessions, or revokes access—verify targets before executing |
| `[REBOOT]` | Requires a system reboot, WSL shutdown, or service restart to take full effect |

## Contributing

Contributions must follow the OS-inheritance layout, use modern non-deprecated tooling, include safety tags, and document concrete failure modes with GitHub alert callouts (`> [!WARNING]`, `> [!CAUTION]`). See [CONTRIBUTING.md](CONTRIBUTING.md) for standards and verification commands.

## License

Released under the [MIT License](LICENSE).
