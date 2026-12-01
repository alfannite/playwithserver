# Elevated Android Ops (Shizuku, Root & ACC)

> **Inherits from:** [Android Hub](../README.md)  
> **Scope:** Shizuku (`uid=2000`) & `rish`, Magisk / KernelSU / APatch (`boot` vs `init_boot`), Canta/Hail/App Ops, ACC 50–60% charge control, AFWall+/`iptables`, SELinux

[← Android Hub](../README.md) | [Root & Shizuku Tips](../../tips-tricks/android/root-shizuku.md) | [Android Images](../../images/android/README.md) | [Home](../../README.md)

## Runbooks & Links

| Guide | Scope |
| --- | --- |
| [01-bootstrap.md](01-bootstrap.md) | Shizuku vs Root matrix, Wireless Debugging Shizuku + Termux `rish`, Magisk/KSU/APatch (`boot` vs `init_boot`), ACC setup |
| [02-tools.md](02-tools.md) | Shizuku/`rish`, Canta/Hail/App Ops, `magisk`/`ksud`, `acc`, AFWall+ & `iptables`/`ip6tables`/`nft`, SELinux tools |
| [03-hardening.md](03-hardening.md) | Scoping `su`/Shizuku prompts, keeping SELinux Enforcing, dual-stack AFWall+ egress whitelist, module ZIP security audit |
| [04-troubleshooting.md](04-troubleshooting.md) | Module bootloop recovery (Safe Mode, `--remove-modules`), wrong `boot`/`init_boot` flash, `rish`, ACC, AFWall+ lockout |
| **Tips & Tricks** | [Android Base](../../tips-tricks/android/README.md) → [Root & Shizuku Tips](../../tips-tricks/android/root-shizuku.md) |
