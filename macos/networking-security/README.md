# macOS Networking & Security

> **Inherits from:** [macOS Hub](../README.md)  
> **Scope:** `networksetup`, `scutil`, `dscacheutil`, Packet Filter (`pfctl`), `socketfilterfw`, `lsof`/`nettop`, `spctl`/`codesign`, `fdesetup`, LuLu

[← macOS Hub](../README.md) | [macOS Tips & Tricks](../../tips-tricks/macos/README.md) | [Home](../../README.md)

## Runbooks & Links

| Guide | Scope |
| --- | --- |
| [01-bootstrap.md](01-bootstrap.md) | Hardware port mapping, `scutil` hostnames, `networksetup` IP/DNS, `socketfilterfw`, custom `pf` anchor scaffolding, SIP baseline |
| [02-tools.md](02-tools.md) | `pfctl`, `scutil`, `networksetup`, `lsof` & `nettop`, `socketfilterfw`, `spctl`/`codesign`/`xattr`, `fdesetup`/`csrutil`, LuLu |
| [03-hardening.md](03-hardening.md) | OpenSSH `10-hardening.conf`, container/VPN-safe `pf` ruleset + 90s rollback, LaunchDaemon persistence, BSD sysctls |
| [04-troubleshooting.md](04-troubleshooting.md) | `dig` vs `mDNSResponder` DNS mismatch, `pflog0` live drops, `socketfilterfw` upgraded binaries, quarantine & VPN routes |
| **Tips & Tricks** | [macOS Base Tips](../../tips-tricks/macos/README.md) (`/etc/resolver`, `pf` redirect/rate-limit, `pktap`, Keychain CA trust) |
