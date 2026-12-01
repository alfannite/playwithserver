# openSUSE Tumbleweed Tips & Tricks

> **Inherits from:** [Linux Base Tips & Tricks](../README.md) → [openSUSE Base Tips & Tricks](README.md)

openSUSE Tumbleweed rolling-release workflows: `/usr/etc` vendor configuration separation, mandatory `zypper dup` upgrades, and SELinux enforcing hygiene.

[← openSUSE Tips & Tricks](README.md) | [SUSE Images](../../../images/linux/suse/README.md) | [Home](../../../README.md)

## Contents

- [Master /usr/etc Vendor Configuration Separation](#master-usretc-vendor-configuration-separation)
- [Mandatory zypper dup Upgrade Discipline](#mandatory-zypper-dup-upgrade-discipline)
- [SELinux Enforcing on Tumbleweed](#selinux-enforcing-on-tumbleweed)

## Master /usr/etc Vendor Configuration Separation

On Tumbleweed (and MicroOS), vendor defaults for `sshd`, `sudoers`, `nsswitch.conf`, `login.defs`, and `sysctl` live in `/usr/etc/` while local administrator overrides live in `/etc/`:

`[NON-ROOT]`
```bash
ls -la /usr/etc/ssh/
cat /usr/etc/nsswitch.conf
```

> [!WARNING]
> If `/etc/ssh/sshd_config` does not exist on Tumbleweed, OpenSSH is reading `/usr/etc/ssh/sshd_config` (which includes `/etc/ssh/sshd_config.d/*.conf`). Place local overrides in `/etc/ssh/sshd_config.d/99-local.conf` instead of copying the full vendor file.

## Mandatory zypper dup Upgrade Discipline

`[ROOT]`
```bash
sudo zypper dup --dry-run
sudo zypper dup
```

> [!CAUTION]
> Never use `zypper up` on Tumbleweed; rolling snapshot transitions (package splits, obsoletes, version changes) require `zypper dup` to keep libraries ABI-consistent.

## SELinux Enforcing on Tumbleweed

Modern Tumbleweed defaults to SELinux **Enforcing**. Use `semanage port`, `setsebool -P`, `restorecon -Rv`, and `:Z`/`:z` on Podman/Docker volumes rather than `setenforce 0`.
