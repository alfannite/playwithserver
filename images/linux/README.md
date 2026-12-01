# Linux Base Image Deployment & Cloud-Init Rules

Common checksum verification, cross-OS terminal download commands (`wget` / macOS / Windows 7–11 built-in), cloud-init boot stages, fast Proxmox VE (`qm`) and KVM (`virt-install`) deployment recipes, offline `virt-customize` preparation, and template sysprep workflows **inherited by all Linux image derivatives**.

[← Images Catalog](../README.md) | [Interactive Downloader](../../docs/index.html) | [Linux Hub](../../linux/README.md) | [Home](../../README.md)

## Contents

- [ISO vs Cloud-Init Images](#iso-vs-cloud-init-images)
- [Copyable Multi-OS Terminal Download Commands](#copyable-multi-os-terminal-download-commands)
- [How Cloud-Init Executes on First Boot](#how-cloud-init-executes-on-first-boot)
- [Fast Proxmox VE Template Recipe (60 Seconds)](#fast-proxmox-ve-template-recipe-60-seconds)
- [Direct KVM / libvirt Boot with virt-install](#direct-kvm--libvirt-boot-with-virt-install)
- [Offline Pre-Bake and Cloud-Init Debug Cheatsheet](#offline-pre-bake-and-cloud-init-debug-cheatsheet)

## ISO vs Cloud-Init Images

- **Use `.iso` images** for bare-metal servers, hypervisor hosts (Proxmox VE), custom disk/RAID/LUKS partitioning, or Kickstart/Preseed unattended installs.
- **Use Cloud-Init `.qcow2` / `.img` images** for Proxmox VE, OpenStack, and KVM VMs: zero interactive installer, automatic root partition growth (`growpart` + `resizefs`), SSH key injection, and static/DHCP IP provisioning on first boot.
- **Image variant meanings:** Choose `genericcloud` / `minimal` for virtual machines (`virtio` drivers), `generic` when passing through physical PCIe/USB hardware, and `nocloud` only for passwordless local lab tests.

## Copyable Multi-OS Terminal Download Commands

Use the [Interactive OS Images Downloader](https://alfannite.github.io/playwithserver/) (or `.\scripts\images-portal.ps1` / `./scripts/images-portal.sh`) to generate per-distro commands automatically with your chosen local folder, or copy these portable patterns directly:

**Linux (`wget` — GNU & Alpine BusyBox compatible):**

```bash
mkdir -p ./iso && wget -c -O "./iso/debian-13.8.0-amd64-netinst.iso" "https://cdimage.debian.org/debian-cd/current/amd64/iso-cd/debian-13.8.0-amd64-netinst.iso"
```

**macOS (`wget` with automatic `curl` fallback):**

```bash
mkdir -p ~/Downloads/iso && (command -v wget >/dev/null 2>&1 && wget -c -O ~/Downloads/iso/debian-13.8.0-amd64-netinst.iso "https://cdimage.debian.org/debian-cd/current/amd64/iso-cd/debian-13.8.0-amd64-netinst.iso" || curl -fL -C - -o ~/Downloads/iso/debian-13.8.0-amd64-netinst.iso "https://cdimage.debian.org/debian-cd/current/amd64/iso-cd/debian-13.8.0-amd64-netinst.iso")
```

**Windows (CMD & PowerShell — Windows 7 SP1 / 8 / 10 / 11 / Server 2012–2025 compatible without installing external tools):**

```cmd
powershell -NoProfile -Command "New-Item -ItemType Directory -Force -Path 'D:\ISO'|Out-Null;Set-Location -LiteralPath 'D:\ISO';try{[Net.ServicePointManager]::SecurityProtocol=[Net.SecurityProtocolType](3072)}catch{};if(Get-Command curl.exe -ErrorAction 0){curl.exe -fL -C - -o 'debian-13.8.0-amd64-netinst.iso' 'https://cdimage.debian.org/debian-cd/current/amd64/iso-cd/debian-13.8.0-amd64-netinst.iso'}else{(New-Object Net.WebClient).DownloadFile('https://cdimage.debian.org/debian-cd/current/amd64/iso-cd/debian-13.8.0-amd64-netinst.iso',(Join-Path (Get-Location) 'debian-13.8.0-amd64-netinst.iso'))}"
```

## How Cloud-Init Executes on First Boot

```mermaid
flowchart TD
    A["1. Local Stage: Mount NoCloud ISO & Net Config"] --> B["2. Network Stage: Bring Up NIC & Metadata"]
    B --> C["3. Config Stage: Grow FS, Users & SSH Keys"]
    C --> D["4. Final Stage: Packages & runcmd"]
```

> [!WARNING]
> Never shrink a template disk below the upstream cloud image's virtual size (typically 2–10 GB). Always expand `scsi0` to your target size (e.g., `20G`)—cloud-init expands the filesystem automatically on first boot.

## Fast Proxmox VE Template Recipe (60 Seconds)

`[ROOT]` (run on Proxmox VE host; substitute `BASE` and `IMG` from the target distro page)
```bash
VMID=9000
STORAGE="local-lvm"
BASE="https://cloud.debian.org/images/cloud/bookworm/latest"
IMG="debian-12-genericcloud-amd64.qcow2"

curl -fLO "${BASE}/${IMG}"

qm create "${VMID}" --name "debian12-cloud-tpl" \
  --memory 2048 --cores 2 --cpu host \
  --net0 virtio,bridge=vmbr0 --ostype l26
qm importdisk "${VMID}" "${IMG}" "${STORAGE}"
qm set "${VMID}" --scsihw virtio-scsi-single \
  --scsi0 "${STORAGE}:vm-${VMID}-disk-0,discard=on,iothread=1,ssd=1"
qm set "${VMID}" --ide2 "${STORAGE}:cloudinit" --boot order=scsi0
qm set "${VMID}" --serial0 socket --vga serial0 --agent enabled=1
qm set "${VMID}" --ciuser opsadmin \
  --sshkeys ~/.ssh/authorized_keys --ipconfig0 ip=dhcp
qm disk resize "${VMID}" scsi0 20G
qm template "${VMID}"
```

## Direct KVM / libvirt Boot with virt-install

`[ROOT]` (on Linux KVM host with `virt-install` 4.0+)
```bash
IMG="/var/lib/libvirt/images/rocky9-node01.qcow2"
BASE="https://dl.rockylinux.org/pub/rocky/9/images/x86_64"
curl -fL -o "${IMG}" "${BASE}/Rocky-9-GenericCloud-Base.latest.x86_64.qcow2"
qemu-img resize "${IMG}" 20G

virt-install \
  --name rocky9-node01 \
  --memory 2048 --vcpus 2 --cpu host-passthrough \
  --disk path="${IMG}",format=qcow2,bus=virtio \
  --os-variant rocky9 \
  --network network=default,model=virtio \
  --graphics none --console pty,target_type=serial \
  --import \
  --cloud-init root-ssh-key="${HOME}/.ssh/id_ed25519.pub",disable=on
```

## Offline Pre-Bake and Cloud-Init Debug Cheatsheet

Stock cloud images do **not** include `qemu-guest-agent`. Pre-bake it once offline with `virt-customize`, or attach a Proxmox `cicustom` vendor snippet (`/var/lib/vz/snippets/base-agent.yaml`):

`[NON-ROOT]` / `[ROOT]`
```bash
# Verify SHA512 / SHA256 checksums before importing
curl -fLO "${BASE}/SHA512SUMS"
sha512sum --ignore-missing -c SHA512SUMS

# Pre-bake qemu-guest-agent offline & truncate machine-id BEFORE qm importdisk [ROOT]
sudo virt-customize -a debian-12-genericcloud-amd64.qcow2 \
  --install qemu-guest-agent \
  --run-command 'systemctl enable qemu-guest-agent' \
  --truncate /etc/machine-id

# Inside guest VM: inspect cloud-init stages and validate YAML
cloud-init status --wait --long
cloud-init analyze blame
sudo cloud-init schema --system

# Disable cloud-init network overwrites after taking manual Netplan/interfaces control
echo 'network: {config: disabled}' | sudo tee /etc/cloud/cloud.cfg.d/99-disable-network-config.cfg

# Reset cloud-init cleanly right before templating [DESTRUCTIVE]
sudo cloud-init clean --logs --reboot
```

> [!CAUTION]
> Forgetting `--truncate /etc/machine-id` before converting a VM to a template causes every cloned VM to share the exact same DHCP client DUID and receive duplicate IPs. Never boot a template VM after sysprep—see [linux-sysprep-template.sh](../../scripts/linux/linux-sysprep-template.sh).
