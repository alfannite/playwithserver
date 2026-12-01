# Debian Base Tips & Tricks

> **Inherits from:** [Linux Base Tips & Tricks](../README.md)  
> **Inherited by:** [Ubuntu Tips & Tricks](ubuntu.md) | [Proxmox VE Tips & Tricks](proxmox.md)

APT pinning, Debian backports, non-interactive `dpkg` config handling, minimal `norecommends` policies, and package auditing tricks applicable to Debian and all Debian-derived systems.

[← Linux Tips & Tricks](../README.md) | [Debian Hub](../../../linux/debian/README.md) | [Home](../../../README.md)

## Contents

- [Pin a Single Backports Package Without Upgrading Everything](#pin-a-single-backports-package-without-upgrading-everything)
- [Safe Config File Handling During Non-Interactive Upgrades](#safe-config-file-handling-during-non-interactive-upgrades)
- [Keep Minimal Hosts Lean by Skipping Recommended Bloat](#keep-minimal-hosts-lean-by-skipping-recommended-bloat)
- [Audit Manually Installed Packages and Package Checksums](#audit-manually-installed-packages-and-package-checksums)

## Pin a Single Backports Package Without Upgrading Everything

Debian backports defaults to pin priority `100`, meaning packages are never pulled automatically unless requested. To keep a single package (such as `linux-image-amd64` or `btrfs-progs`) continuously updated from backports while holding the rest of the OS on stable:

`[ROOT]`
```bash
CODENAME="$(. /etc/os-release && echo "$VERSION_CODENAME")"

cat <<EOF > /etc/apt/preferences.d/90-backports-kernel.pref
Package: linux-image-amd64 linux-headers-amd64
Pin: release a=${CODENAME}-backports
Pin-Priority: 500
EOF

apt-cache policy linux-image-amd64
```

## Safe Config File Handling During Non-Interactive Upgrades

When upgrading headless servers via Ansible or CI, prevent `dpkg` from hanging on modified config prompts while preserving your customized `/etc/` files:

`[ROOT]`
```bash
DEBIAN_FRONTEND=noninteractive apt-get upgrade -y \
  -o Dpkg::Options::="--force-confdef" \
  -o Dpkg::Options::="--force-confold"
```

After patching, locate any `.dpkg-dist` or `.dpkg-new` files left by upgraded packages and merge upstream changes intentionally:

`[ROOT]`
```bash
find /etc -name '*.dpkg-*' -o -name '*.ucf-*'
```

## Keep Minimal Hosts Lean by Skipping Recommended Bloat

By default, APT installs `Recommends` packages (often pulling X11 libraries or docs onto headless servers). Keep image footprints small globally:

`[ROOT]`
```bash
cat <<'EOF' > /etc/apt/apt.conf.d/99-norecommends
APT::Install-Recommends "false";
APT::Install-Suggests "false";
EOF
```

## Audit Manually Installed Packages and Package Checksums

`[NON-ROOT]` / `[ROOT]`
```bash
# List packages explicitly installed (excluding base/priority required) [NON-ROOT]
comm -23 <(apt-mark showmanual | sort) <(gzip -dc /var/log/installer/initial-status.gz 2>/dev/null | sed -n 's/^Package: //p' | sort)

# Check if a kernel or glibc update requires a reboot [NON-ROOT]
[ -f /var/run/reboot-required ] && cat /var/run/reboot-required /var/run/reboot-required.pkgs || echo "No reboot required"

# Verify whether package files on disk were modified from maintainer checksums [ROOT]
dpkg --verify
```
