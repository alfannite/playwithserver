# Alpine Linux

> **Inherits from:** [Linux Common](../common/README.md) *(overrides `systemd` with **OpenRC** and `glibc` with **`musl`**)*  
> **Deployment Modes:** `sys` · `diskless` (`tmpfs` + `lbu`) · `data` · OCI Containers

Operations runbooks for Alpine Linux hosts, edge routers, and minimal containers covering `setup-alpine`, `apk`, `doas`, OpenRC, `awall`/`nftables`, and `lbu`.

[← Linux Hub](../README.md) | [Alpine Tips & Tricks](../../tips-tricks/linux/alpine/README.md) | [Alpine Images](../../images/linux/alpine/README.md) | [Home](../../README.md)

## Runbooks & Links

| Guide | Scope |
| --- | --- |
| [01-bootstrap.md](01-bootstrap.md) | `setup-alpine`, `community` repo, `doas`, `tzdata` & `chrony`, OpenRC runlevels, `lbu` persistence |
| [02-tools.md](02-tools.md) | `apk` (`--no-cache`, `--virtual`), `rc-service`/`rc-status`, `lbu`, `doas`, `iproute2-ss`, `drill`, `awall`, `btop`/`sysstat` |
| [03-hardening.md](03-hardening.md) | `doas` policy, OpenSSH, isolated `nftables` table vs `awall`, `sysctl`, non-root OCI image hardening |
| [04-troubleshooting.md](04-troubleshooting.md) | `musl` DNS/stack/linker diagnostics, `rc-service zap`, `apk` world repair, `lbu` overlay rollback |
| **Tips & Tricks** | [Alpine Tips & Tricks](../../tips-tricks/linux/alpine/README.md) |
| **Images (ISO & Cloud)** | [Alpine ISOs, UEFI/BIOS QCOW2 & Mini RootFS](../../images/linux/alpine/README.md) |
