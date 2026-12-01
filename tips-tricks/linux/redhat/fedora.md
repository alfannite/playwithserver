# Fedora Server & CoreOS Tips & Tricks

> **Inherits from:** [Linux Base Tips & Tricks](../README.md) → [Red Hat Base Tips & Tricks](README.md)

Fedora-specific differences including `dnf5` CLI changes, native Podman + `netavark` integration, and Fedora CoreOS `rpm-ostree` / Ignition immutable practices.

[← Red Hat Tips & Tricks](README.md) | [Fedora Images](../../../images/linux/redhat/fedora.md) | [Home](../../../README.md)

## Contents

- [DNF5 Flag Differences (Fedora 41+)](#dnf5-flag-differences-fedora-41)
- [Native Podman and netavark on Fedora](#native-podman-and-netavark-on-fedora)
- [Fedora CoreOS Immutable Hygiene](#fedora-coreos-immutable-hygiene)

## DNF5 Flag Differences (Fedora 41+)

Fedora 41+ replaces Python `dnf4` with C++ `dnf5`. Several plugin invocations differ from Rocky/Alma/RHEL 9:

| Task | EL 9 (`dnf4`) | Fedora 41+ (`dnf5`) |
| --- | --- | --- |
| Check reboot needed | `needs-restarting -r` | `dnf needs-restarting -r` (or `dnf offline-upgrade`) |
| Lock package version | `dnf versionlock add <pkg>` | `dnf versionlock add <pkg>` (`libdnf5-plugin-actions` / built-in) |
| Offline system upgrade | `dnf system-upgrade` | `dnf offline-upgrade download` + `dnf offline-upgrade reboot` |

`[ROOT]`
```bash
dnf --version
dnf needs-restarting -r
dnf needs-restarting -s
```

## Native Podman and netavark on Fedora

Fedora pairs Podman with `netavark` and `aardvark-dns` by default, integrating cleanly with `firewalld` without requiring manual `docker` zone restarts on `firewall-cmd --reload`. Combine with Podman Quadlet `.container` units in `/etc/containers/systemd/` (or `~/.config/containers/systemd/` for rootless) as shown in [Containers Ops](../../../linux/common/containers-ops.md).

## Fedora CoreOS Immutable Hygiene

Fedora CoreOS updates atomically via `zincati` + `rpm-ostree` and provisions declaratively via **Ignition** JSON (transpiled from human-readable **Butane** `.bu` YAML):

`[NON-ROOT]` (workstation — transpile Butane to Ignition)
```bash
# Install butane on workstation, then convert config.bu -> config.ign
butane --pretty --strict < node01.bu > node01.ign
```

`[ROOT]` (inside CoreOS host)
```bash
# Inspect active ostree deployment and rollback status
rpm-ostree status
# Roll back immediately to previous deployment on reboot
sudo rpm-ostree rollback
```
