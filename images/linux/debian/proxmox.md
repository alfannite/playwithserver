# Proxmox VE & PBS Images + Cloud-Init UI Guide

> **Inherits from:** [Linux Base Image Rules](../README.md) → [Debian Images](README.md)

Official Proxmox Virtual Environment (PVE) and Proxmox Backup Server (PBS) installer ISOs plus step-by-step Proxmox Cloud-Init VM configuration tips.

[← Debian Images](README.md) | [Proxmox Tips & Tricks](../../../tips-tricks/linux/debian/proxmox.md) | [Home](../../../README.md)

## Contents

- [Official Hypervisor & Backup ISOs](#official-hypervisor--backup-isos)
- [Proxmox VE Cloud-Init UI & Hardware Tips](#proxmox-ve-cloud-init-ui--hardware-tips)
- [Verification & Troubleshooting](#verification--troubleshooting)

## Official Hypervisor & Backup ISOs

| Product | Media Format | Direct Official ISO (`amd64`) | Directory / Checksums |
| --- | --- | --- | --- |
| **Proxmox VE 9.3** | Bare-metal Installer ISO | [proxmox-ve_9.3-1.iso](https://enterprise.proxmox.com/iso/proxmox-ve_9.3-1.iso) | [enterprise.proxmox.com/iso/](https://enterprise.proxmox.com/iso/) |
| **Proxmox VE 8.4** | Legacy Branch ISO | [proxmox-ve_8.4-1.iso](https://enterprise.proxmox.com/iso/proxmox-ve_8.4-1.iso) | [enterprise.proxmox.com/iso/](https://enterprise.proxmox.com/iso/) |
| **Proxmox Backup Server 4.2** | Bare-metal Installer ISO | [proxmox-backup-server_4.2-1.iso](https://enterprise.proxmox.com/iso/proxmox-backup-server_4.2-1.iso) | [enterprise.proxmox.com/iso/](https://enterprise.proxmox.com/iso/) |

> [!NOTE]
> You can also install Proxmox VE on top of a clean **Debian 12/13** base install (useful for custom ZFS/mdadm/LVM layouts or cloud bare-metal providers without custom ISO mounting).

## Proxmox VE Cloud-Init UI & Hardware Tips

When deploying any Linux `.qcow2`/`.img` cloud image on Proxmox VE (via GUI or `qm`), apply these five baseline settings:

1. **Attach Cloud-Init Drive, VirtIO SCSI, and Serial Port:**
   - **Hardware -> Add -> CloudInit Drive** (`ide2` on `local-lvm` or shared pool).
   - Set **SCSI Controller** to `VirtIO SCSI single`.
   - **Hardware -> Add -> Serial Port** (`serial0`) + **Display -> Serial terminal 0** so you can copy-paste cleanly inside `xterm.js` instead of noVNC.
2. **Inject SSH Key, Set Static IP, and Always Click `Regenerate Image`:**
   - Leave **Password** blank in production and paste your Ed25519 public key in **Cloud-Init -> SSH public key**.
   - Whenever you edit IP, DNS, user, or SSH keys after VM creation, **click `Regenerate Image`** (or run `qm cloudinit update <VMID>`) before rebooting—otherwise the stale cloud-init ISO remains mounted.
3. **Put `scsi0` First in Boot Order + Enable `discard=on,iothread=1`:**
   - After `qm importdisk`, Proxmox leaves `scsi0` unchecked in **Options -> Boot Order**. Enable `scsi0` as Boot #1 and check **Discard** (`discard=on`) + **IO thread** (`iothread=1`) so guest `fstrim` reclaims thin storage blocks.
4. **Switch CPU Type to `host` or `x86-64-v3` for Modern Distros:**
   - Proxmox defaults new VMs to `x86-64-v2-AES`, which causes an immediate kernel panic on **Rocky 10, AlmaLinux 10, RHEL 10, CentOS Stream 10**, and `x86-64-v3` builds (e.g., CachyOS). Set **Hardware -> Processors -> Type** to `host` (single node) or `x86-64-v3` (heterogeneous cluster live migration).
5. **Auto-Install `qemu-guest-agent` via `cicustom` Vendor Snippet:**
   ```yaml
   # /var/lib/vz/snippets/base-agent.yaml
   # Attach via: qm set 9000 --cicustom "vendor=local:snippets/base-agent.yaml"
   #cloud-config
   package_update: true
   packages:
     - qemu-guest-agent
     - curl
     - htop
   runcmd:
     - systemctl enable --now qemu-guest-agent
   ```

<details>
<summary>Optional: Reference Proxmox VE UI Screenshots (Light-Background Upstream Docs)</summary>

- [Hardware tab (CloudInit Drive, VirtIO SCSI, Serial Port)](https://raw.githubusercontent.com/proxmox/pve-docs/master/images/screenshot/gui-cloudinit-hardware.png)
- [Cloud-Init tab (User, SSH Key, IP Config, Regenerate Image)](https://raw.githubusercontent.com/proxmox/pve-docs/master/images/screenshot/gui-cloudinit-config.png)
- [Edit Boot Order & Disk options](https://raw.githubusercontent.com/proxmox/pve-docs/master/images/screenshot/gui-qemu-edit-bootorder.png)
- [Processors CPU Type dropdown](https://raw.githubusercontent.com/proxmox/pve-docs/master/images/screenshot/gui-create-vm-cpu.png)

</details>

## Verification & Troubleshooting

| Symptom | Diagnostic Command | Fix |
| --- | --- | --- |
| SSH key rejected on first boot | `sudo cat /var/log/cloud-init-output.log` | Verify datasource ISO (`lsblk -f`), run `qm cloudinit update <VMID>`, check default user |
| Cloned VMs receive identical DHCP IP | `cat /etc/machine-id` | Truncate `/etc/machine-id` to 0 bytes before converting VM to template |
| Slow 2-minute hang during boot | `cloud-init analyze blame` | Static IP missing gateway or `wait-online` blocking on unplugged secondary NIC |
| Kernel panic on Rocky/Alma 10 boot | `qm config <VMID> \| grep cpu` | Switch VM CPU from `kvm64`/`x86-64-v2` to `host` or `x86-64-v3` |
