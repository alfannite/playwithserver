# Red Hat / Enterprise Linux Base Tips & Tricks

> **Inherits from:** [Linux Base Tips & Tricks](../README.md)  
> **Inherited by:** [RHEL](rhel.md) | [Rocky & AlmaLinux](rocky-alma.md) | [Fedora](fedora.md)

Core `dnf` workflows, SELinux domain/context shortcuts, `firewalld` policy objects, and `nmcli` multi-NIC/VLAN tricks inherited across the Red Hat Enterprise Linux family.

[← Linux Tips & Tricks](../README.md) | [Red Hat Hub](../../../linux/redhat/README.md) | [Home](../../../README.md)

## Contents

- [DNF Speed, History Rollback, and Offline Downloads](#dnf-speed-history-rollback-and-offline-downloads)
- [SELinux Operational Shortcuts](#selinux-operational-shortcuts)
- [firewalld Policies and Container Zones](#firewalld-policies-and-container-zones)
- [NetworkManager VLAN and DNS Tricks](#networkmanager-vlan-and-dns-tricks)

## DNF Speed, History Rollback, and Offline Downloads

### Parallel Downloads and Kernel Retention

Add parallel downloads and clean kernel retention to `/etc/dnf/dnf.conf`:

`[ROOT]`
```ini
# Append under [main] in /etc/dnf/dnf.conf
max_parallel_downloads=10
fastestmirror=True
installonly_limit=3
defaultyes=False
```

### Roll Back a Bad Package Transaction

`[ROOT]`
```bash
dnf history list | head -n 15
dnf history info 24
dnf history undo 24
```

### Download RPMs Offline Without Installing

`[NON-ROOT]`
```bash
dnf download --resolve --destdir=/tmp/rpms nginx
```

## SELinux Operational Shortcuts

### Use Per-Domain Permissive Mode Instead of `setenforce 0`

Never drop the entire host to `Permissive` just to debug one daemon. Put only the single SELinux domain (for example, `httpd_t`) into permissive mode so every other service stays protected:

`[ROOT]`
```bash
semanage permissive -a httpd_t
semanage permissive -l
semanage permissive -d httpd_t
```

### Inspect All Local SELinux Customizations

`[ROOT]`
```bash
semanage export
semanage boolean -l -C
```

### Clone Existing Contexts for Non-Standard Paths

When relocating a service directory (for example, moving `/var/lib/pgsql` to `/srv/pgsql`), use `semanage fcontext -a -e` equivalency instead of hand-writing regexes:

`[ROOT]`
```bash
semanage fcontext -a -e /var/lib/pgsql /srv/pgsql
restorecon -Rv /srv/pgsql
```

> [!WARNING]
> Avoid blindly piping `ausearch` output into `audit2allow -M mypol && semodule -i mypol.pp`. Nine times out of ten, a denial is caused by a mislabeled file (`restorecon`) or an existing SELinux boolean (`setsebool -P`). Always inspect `sealert -a /var/log/audit/audit.log` first.

## firewalld Policies and Container Zones

### Use Policy Objects Instead of Legacy Direct Rules

In EL 9+ (`firewalld` >= 0.9 with `nftables`), use **policy objects** instead of deprecated `--direct` rules to control cross-zone forwarded traffic:

`[ROOT]`
```bash
firewall-cmd --get-policies
firewall-cmd --info-policy=allow-host-ipv6

# Example: permit forwarding from WireGuard zone (wg) to internal zone
firewall-cmd --permanent --new-policy wg-to-internal
firewall-cmd --permanent --policy wg-to-internal --add-ingress-zone wg
firewall-cmd --permanent --policy wg-to-internal --add-egress-zone internal
firewall-cmd --permanent --policy wg-to-internal --set-target ACCEPT
firewall-cmd --reload
```

### Container Compatibility with firewalld

Podman uses `netavark` and integrates cleanly with `firewalld`. On Docker CE hosts, reload/restart Docker after `firewall-cmd --reload` so Docker re-injects its NAT/filter chains:

`[ROOT]`
```bash
firewall-cmd --get-zone-of-interface=docker0
firewall-cmd --zone=public --query-masquerade
systemctl restart docker
```

> [!WARNING]
> Running `firewall-cmd --reload` on a host running Docker flushes Docker's runtime NAT/filter chains unless `firewalld` is aware of the `docker` zone or Docker is restarted immediately afterward.

## NetworkManager VLAN and DNS Tricks

### Create a Persistent Tagged VLAN Interface via nmcli

`[ROOT]`
```bash
nmcli connection add type vlan con-name vlan120 ifname ens18.120 \
  vlan.parent ens18 vlan.id 120 \
  ipv4.method manual ipv4.addresses 10.120.0.25/24 \
  802-3-ethernet.mtu 9000

nmcli connection up vlan120
```

### Prevent DHCP from Overwriting Manual DNS Servers

`[ROOT]`
```bash
nmcli connection modify ens18 ipv4.ignore-auto-dns yes
nmcli connection modify ens18 ipv4.dns "10.10.0.10 10.10.0.11"
nmcli connection up ens18
```
