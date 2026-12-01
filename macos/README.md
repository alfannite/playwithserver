# macOS Administration Hub

Field guide for Darwin/macOS systems administration, BSD/macOS networking and security tooling, and running Apple Silicon or Intel Macs as 24/7 headless servers.

[← Home](../README.md) | [macOS Tips & Tricks](../tips-tricks/macos/README.md) | [macOS Images](../images/macos/README.md)

## Variant Guides

| Variant | Target Scope | Bootstrap | Tools | Hardening | Troubleshooting | Tips |
| --- | --- | --- | --- | --- | --- | --- |
| `system-admin` | `launchd`, `pmset`, `diskutil`/APFS, `tmutil`, `defaults` | [01 Bootstrap](system-admin/01-bootstrap.md) | [02 Tools](system-admin/02-tools.md) | [03 Hardening](system-admin/03-hardening.md) | [04 Troubleshooting](system-admin/04-troubleshooting.md) | [Base Tips](../tips-tricks/macos/README.md) |
| `networking-security` | `pfctl`, `scutil`, `networksetup`, `lsof`, SIP, FileVault | [01 Bootstrap](networking-security/01-bootstrap.md) | [02 Tools](networking-security/02-tools.md) | [03 Hardening](networking-security/03-hardening.md) | [04 Troubleshooting](networking-security/04-troubleshooting.md) | [Apple Silicon](../tips-tricks/macos/apple-silicon.md) · [Intel](../tips-tricks/macos/intel.md) |
| `mac-as-server` | 24/7 headless Mac Mini, Brewfile, OrbStack/Colima, UTM | [01 Bootstrap](mac-as-server/01-bootstrap.md) | [02 Tools](mac-as-server/02-tools.md) | [03 Hardening](mac-as-server/03-hardening.md) | [04 Troubleshooting](mac-as-server/04-troubleshooting.md) | [Mac Server Tips](../tips-tricks/macos/mac-server.md) |

## Darwin / BSD vs GNU Linux Differences

| Utility | GNU Linux Behavior | macOS / BSD Behavior | Portable / Fix |
| --- | --- | --- | --- |
| `sed -i` | `sed -i 's/foo/bar/g' file` | Requires backup suffix: `sed -i '' 's/foo/bar/g' file` | Install `gnu-sed` (`gsed`) or `perl -pi -e` |
| `date` | `date -d '2 days ago' +%F` | `date -v-2d +%F`, `date -r 1700000000` | Install `coreutils` (`gdate`) |
| `stat` | `stat -c '%a %U:%G %s' file` | `stat -f '%Lp %Su:%Sg %z' file` | Use `gstat` from `coreutils` |
| `readlink` | `readlink -f path` | Supported on macOS 12.3+ | Use `realpath` |
| `grep` | `grep -P` (PCRE) supported | `-P` unsupported in BSD `grep` | Use `rg` (ripgrep) or `ggrep` |
| `ps` | `ps aux --sort=-%mem` | No `--sort`; use `ps aux -m` or `-r` | `ps -axo pid,ppid,%cpu,%mem,comm -r` |
| `xargs` | `xargs -r` | Skips empty input by default | Omit `-r` or use `gxargs` |
| `base64` | `base64 -w 0` | Unwrapped by default; `-D` or `-d` | `base64 \| tr -d '\n'` |
| `tar` | Standard POSIX/GNU tar | Adds AppleDouble `._*` xattrs | `COPYFILE_DISABLE=1 tar -czf ...` |
| `free` / `/proc` | `/proc/meminfo`, `free -h` | No `/proc` filesystem | `vm_stat`, `memory_pressure`, `sysctl hw.memsize` |
| `ss` / `ip` | `ss -tulpn`, `ip addr` | Not present | `lsof -nP -iTCP -sTCP:LISTEN`, `ifconfig`, `scutil --nwi` |

> [!WARNING]
> Do not prepend Homebrew's `gnubin` directory ahead of `/usr/bin` in system-wide root `PATH` profiles. Apple installers and `launchd` plists expect BSD flag semantics and can break if `sed` or `tar` resolves to GNU variants.

## Related Scripts

- [scripts/macos/mac-headless-server.sh](../scripts/macos/mac-headless-server.sh) — Configure `pmset` for 24/7 operation, enable Remote Login (SSH), and apply `Brewfile.server`
- [scripts/macos/Brewfile.server](../scripts/macos/Brewfile.server) — Curated Homebrew bundle for headless ops Macs
