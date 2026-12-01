# Red Hat Enterprise Linux (RHEL) Tips & Tricks

> **Inherits from:** [Linux Base Tips & Tricks](../README.md) → [Red Hat Base Tips & Tricks](README.md)

RHEL-specific workflows for `subscription-manager` repository IDs, CodeReady Builder (CRB), backported CVE auditing, and custom `tuned` profile inheritance.

[← Red Hat Tips & Tricks](README.md) | [RHEL Images](../../../images/linux/redhat/rhel.md) | [Home](../../../README.md)

## Contents

- [Enable CodeReady Builder (CRB) via subscription-manager](#enable-codeready-builder-crb-via-subscription-manager)
- [Audit Backported Security CVEs Accurately](#audit-backported-security-cves-accurately)
- [Custom tuned Profile Inheritance](#custom-tuned-profile-inheritance)

## Enable CodeReady Builder (CRB) via subscription-manager

Unlike Rocky or AlmaLinux, RHEL uses full subscription repository IDs rather than the short `crb` alias:

`[ROOT]`
```bash
subscription-manager repos --enable "codeready-builder-for-rhel-9-$(arch)-rpms"
# On RHEL 10:
# subscription-manager repos --enable "codeready-builder-for-rhel-10-$(arch)-rpms"

dnf install -y "https://dl.fedoraproject.org/pub/epel/epel-release-latest-9.noarch.rpm"
subscription-manager repos --list-enabled
```

## Audit Backported Security CVEs Accurately

RHEL backports security patches into fixed upstream version numbers (e.g., `openssh-8.7p1-43.el9`). Vulnerability scanners reading only banner strings report false positives—verify fixes directly in RPM changelogs and errata metadata:

`[NON-ROOT]`
```bash
rpm -q --changelog openssh-server | grep -i CVE-2024
dnf updateinfo list --installed --security | head -n 30
```

## Custom tuned Profile Inheritance

Create a custom child profile under `/etc/tuned/` inheriting `virtual-guest` or `throughput-performance` so `tuned` does not overwrite `/etc/sysctl.d/` values after reboot:

`[ROOT]`
```bash
mkdir -p /etc/tuned/prod-server

cat <<'EOF' > /etc/tuned/prod-server/tuned.conf
[main]
summary=Production server tuning inheriting virtual-guest
include=virtual-guest

[sysctl]
vm.swappiness=10
net.core.default_qdisc=fq
net.ipv4.tcp_congestion_control=bbr
net.core.somaxconn=4096
EOF

tuned-adm profile prod-server
tuned-adm verify
```
