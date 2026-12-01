# WSL2 Tips & Tricks

> **Inherits from:** [Windows Base Tips & Tricks](README.md) + [Linux Base Tips & Tricks](../linux/README.md)

Performance tuning and hybrid Windows/Linux workflows for WSL2: eliminating `/mnt/c` `9p` I/O penalties, bridging Windows `ssh-agent` into Linux via `npiperelay` + `socat`, memory/sparse VHD tuning, distro cloning, and mirrored networking.

[← Windows Tips & Tricks](README.md) | [WSL2 Hub](../../windows/wsl2/README.md) | [Home](../../README.md)

## Contents

- [Cross-OS Filesystem Performance Rules](#cross-os-filesystem-performance-rules)
- [Share Windows ssh-agent Keys Inside WSL2](#share-windows-ssh-agent-keys-inside-wsl2)
- [Memory, Swap, and Sparse VHD Tuning](#memory-swap-and-sparse-vhd-tuning)
- [Running Multiple Isolated Distros and Cloning Templates](#running-multiple-isolated-distros-and-cloning-templates)
- [Windows Interop and Git Line Endings](#windows-interop-and-git-line-endings)
- [Mirrored Networking and Localhost Tricks](#mirrored-networking-and-localhost-tricks)

## Cross-OS Filesystem Performance Rules

Accessing files across the `9p`/`drvfs` bridge (`/mnt/c`) incurs 10x–30x metadata latency for `git status`, `npm`, `cargo`, and Docker volumes:

| Storage Location | Linux Path | Windows Path | Recommended Use |
| --- | --- | --- | --- |
| Native WSL2 `ext4.vhdx` | `~/projects/...` | `\\wsl.localhost\<Distro>\home\<user>\...` | Git repos, Docker volumes, builds |
| Windows NTFS (`drvfs`) | `/mnt/c/Users/...` | `C:\Users\...` | Final artifacts, Windows-only apps |

`[NON-ROOT]`
```bash
mkdir -p ~/src && cd ~/src
git clone git@github.com:org/infra.git
code ~/src/infra
explorer.exe .
```

> [!WARNING]
> Never modify files inside `%LOCALAPPDATA%\Packages\...\rootfs` from legacy Windows tools; always access WSL2 files via `\\wsl.localhost\<Distro>\` or VS Code Remote-WSL.

## Share Windows ssh-agent Keys Inside WSL2

Reuse keys stored in Windows `ssh-agent` (or 1Password / YubiKey) without copying private key files into Linux:

```bash
# Simple Git shortcut [NON-ROOT]
git config --global core.sshCommand "ssh.exe"
```

Full UNIX socket bridge (`ssh-add -L`, Ansible, Terraform) — install `npiperelay` on Windows and `socat` inside WSL2:

```powershell
# Windows [NON-ROOT]
winget install --id albertony.npiperelay --source winget --accept-package-agreements --accept-source-agreements
```

```bash
# Inside WSL2 [ROOT] + ~/.bashrc [NON-ROOT]
sudo apt install -y socat

export SSH_AUTH_SOCK="$HOME/.ssh/agent.sock"
if ! ss -a 2>/dev/null | grep -q "$SSH_AUTH_SOCK"; then
    rm -f "$SSH_AUTH_SOCK"
    (setsid socat UNIX-LISTEN:"$SSH_AUTH_SOCK",fork EXEC:"npiperelay.exe -ei -s //./pipe/openssh-ssh-agent",nofork &) >/dev/null 2>&1
fi
```

## Memory, Swap, and Sparse VHD Tuning

| `autoMemoryReclaim` | Behavior | Best For |
| --- | --- | --- |
| `gradual` | Slowly reclaims cached memory after 5 min idle | General dev workstations |
| `dropcache` | Immediately drops Linux page cache when idle | 16 GB laptops running heavy Windows apps |
| `disabled` | Retains page cache up to `memory=` cap | 64 GB+ workstations |

Drop Linux page cache manually without shutting down WSL2 (`[ROOT]`):

```bash
sync && echo 3 | sudo tee /proc/sys/vm/drop_caches
```

Enable `sparseVhd=true` in `%USERPROFILE%\.wslconfig` (or `wsl --manage <Distro> --set-sparse true`) on WSL >= 2.0.9 so `ext4.vhdx` shrinks automatically after `fstrim`. For manual compaction, see [wsl2-compact-vhdx.ps1](../../scripts/windows/wsl2-compact-vhdx.ps1).

## Running Multiple Isolated Distros and Cloning Templates

`[NON-ROOT]`
```powershell
wsl --shutdown
wsl --export Debian "D:\WSL\Templates\debian-12-base.tar"

New-Item -ItemType Directory -Path "D:\WSL\lab-k8s", "D:\WSL\client-alpha" -Force | Out-Null
wsl --import lab-k8s "D:\WSL\lab-k8s" "D:\WSL\Templates\debian-12-base.tar" --version 2
wsl --import client-alpha "D:\WSL\client-alpha" "D:\WSL\Templates\debian-12-base.tar" --version 2
wsl -d lab-k8s
```

> [!WARNING]
> All running WSL2 distributions share **one** Linux kernel and RAM pool inside a single utility VM. `wsl --terminate <Distro>` stops one distro; `wsl --shutdown` stops all of them. After `wsl --import`, restore `[user] default=<username>` in `/etc/wsl.conf`.

## Windows Interop and Git Line Endings

`[NON-ROOT]`
```powershell
# Pipe PowerShell JSON into Linux jq
Get-Process | ConvertTo-Json | wsl jq -r '.[] | select(.WorkingSet64 > 200000000) | .ProcessName' | Sort-Object -Unique
```

```bash
# Prevent CRLF corruption inside Linux repos
git config --global core.autocrlf input
```

## Mirrored Networking and Localhost Tricks

With `networkingMode=mirrored` and `hostAddressLoopback=true` in `%USERPROFILE%\.wslconfig` (Win 11 22H2+ / WSL 2.0+):
- Linux shares Windows host IPs (including VPN adapters), eliminating `netsh portproxy` for LAN access (governed by Hyper-V Firewall).
- Linux containers can reach Windows loopback services (`127.0.0.1`) directly without discovering the NAT gateway IP.
