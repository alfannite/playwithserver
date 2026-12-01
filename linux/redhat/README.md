# Red Hat & Derivatives (RHEL, Rocky, AlmaLinux, Fedora)

> **Inherits from:** [Linux Common](../common/README.md)  
> **Derivatives Covered:** RHEL 9/10 · Rocky Linux 9/10 · AlmaLinux 9/10 · Fedora Server · CentOS Stream

Operations runbooks for the Red Hat / Enterprise Linux family covering DNF/RPM, CRB/EPEL, NetworkManager `nmcli`, `firewalld`, SELinux Enforcing, `tuned`, and `update-crypto-policies`.

[← Linux Hub](../README.md) | [Red Hat Tips & Tricks](../../tips-tricks/linux/redhat/README.md) | [Red Hat Images](../../images/linux/redhat/README.md) | [Home](../../README.md)

## Runbooks & Derivative Links

| Guide | Scope |
| --- | --- |
| [01-bootstrap.md](01-bootstrap.md) | EPEL & CRB repos, guest agents, `nmcli` static IP, `tuned` profiles, Cockpit, `dnf-automatic` |
| [02-tools.md](02-tools.md) | `dnf`/`versionlock`/`needs-restarting`, `rpm`, `nmcli`/`nmtui`, `firewall-cmd`, `semanage`/`restorecon`/`ausearch`, `tuned-adm` |
| [03-hardening.md](03-hardening.md) | SELinux Enforcing + `:Z`/`:z` volumes, `firewalld` rich rules/zones, `update-crypto-policies`, SSH/Cockpit/auditd |
| [04-troubleshooting.md](04-troubleshooting.md) | SELinux AVC 4-step workflow, RPM DB rebuild, `firewalld` drop tracing, `tuned` sysctl drift triage |
| **Tips & Tricks (Inherited)** | [Red Hat Base](../../tips-tricks/linux/redhat/README.md) → [RHEL](../../tips-tricks/linux/redhat/rhel.md) · [Rocky/Alma](../../tips-tricks/linux/redhat/rocky-alma.md) · [Fedora](../../tips-tricks/linux/redhat/fedora.md) |
| **Images (ISO & Cloud)** | [Red Hat Base](../../images/linux/redhat/README.md) → [RHEL](../../images/linux/redhat/rhel.md) · [Rocky/Alma](../../images/linux/redhat/rocky-alma.md) · [Fedora](../../images/linux/redhat/fedora.md) · [CentOS/Oracle/AL2023](../../images/linux/redhat/centos-oracle-al2023.md) |
