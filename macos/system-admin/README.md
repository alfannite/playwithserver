# macOS System Administration

> **Inherits from:** [macOS Hub](../README.md)  
> **Scope:** Apple Silicon & Intel provisioning, Xcode CLT, Homebrew, `launchd`/`launchctl`, `pmset`, `diskutil`/APFS, `tmutil`, `log`, `defaults`

[← macOS Hub](../README.md) | [macOS Tips & Tricks](../../tips-tricks/macos/README.md) | [macOS Images](../../images/macos/README.md) | [Home](../../README.md)

## Runbooks & Links

| Guide | Scope |
| --- | --- |
| [01-bootstrap.md](01-bootstrap.md) | Architecture/prefix check, headless Xcode CLT & Rosetta 2, Homebrew & `~/.zshenv`, GNU parity, NTP & `softwareupdate` |
| [02-tools.md](02-tools.md) | `launchctl` (`bootstrap`/`kickstart`), `pmset`/`caffeinate`, `diskutil` APFS, `tmutil`, `log`, `defaults`, `mdutil` |
| [03-hardening.md](03-hardening.md) | Admin/root hygiene, `sudo_local` Touch ID, SIP/SSV/Gatekeeper, FileVault, `launchd` & `sfltool dumpbtm` audit, auto-patches |
| [04-troubleshooting.md](04-troubleshooting.md) | `launchd` errno 5/78, APFS snapshot space exhaustion, sleep blockers, Spotlight CPU churn, post-upgrade CLT/Homebrew fix |
| **Tips & Tricks** | [macOS Base](../../tips-tricks/macos/README.md) → [Apple Silicon](../../tips-tricks/macos/apple-silicon.md) · [Intel](../../tips-tricks/macos/intel.md) |
