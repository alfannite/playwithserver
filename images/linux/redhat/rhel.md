# Red Hat Enterprise Linux (RHEL) Images

> **Inherits from:** [Linux Base Image Rules](../README.md) → [Red Hat Base Image Rules](README.md)

Official RHEL 9 and RHEL 10 installation ISOs (`boot` / `dvd`) and KVM Guest `qcow2` images via the Red Hat Customer Portal (accessible free with a Red Hat Developer Subscription).

[← Red Hat Images](README.md) | [RHEL Tips & Tricks](../../../tips-tricks/linux/redhat/rhel.md) | [Home](../../../README.md)

## Official Downloads

RHEL binaries require an active Red Hat account (free individual Developer Subscription covers up to 16 production/dev systems):

| Release | Format | Default Cloud User | Portal / Source |
| --- | --- | --- | --- |
| **RHEL 10** (`x86_64` / `aarch64`) | Binary DVD ISO, Boot ISO, KVM Guest `qcow2` | `cloud-user` | [Red Hat Customer Portal Downloads](https://access.redhat.com/downloads/content/479/) |
| **RHEL 9** (`x86_64` / `aarch64`) | Binary DVD ISO, Boot ISO, KVM Guest `qcow2` | `cloud-user` | [Red Hat Developer Portal](https://developers.redhat.com/products/rhel/download) |
| **RHEL Image Builder** | Custom `.qcow2`, `.iso`, AMI, VHDX | Configurable | `composer-cli` / [console.redhat.com](https://console.redhat.com/) |

## Post-Boot Registration on Cloud Images

`[ROOT]`
```bash
subscription-manager register --auto-attach
subscription-manager repos --enable "codeready-builder-for-rhel-9-$(arch)-rpms"
```
