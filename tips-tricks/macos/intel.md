# Intel Mac (x86_64) Tips & Tricks

> **Inherits from:** [macOS Base Tips & Tricks](README.md)

Intel (`x86_64`) Mac operational differences: `/usr/local` Homebrew prefix alignment, legacy kernel extension (`kext`) vs System Extension auditing, and thermal/hardware power diagnostics.

[← macOS Tips & Tricks](README.md) | [macOS Images](../../images/macos/README.md) | [Home](../../README.md)

## Contents

- [Homebrew Prefix and Non-Interactive SSH PATH](#homebrew-prefix-and-non-interactive-ssh-path)
- [Audit Legacy Kernel Extensions (kexts)](#audit-legacy-kernel-extensions-kexts)
- [Intel Hardware and Thermal Diagnostics](#intel-hardware-and-thermal-diagnostics)

## Homebrew Prefix and Non-Interactive SSH PATH

Intel Macs install Homebrew into `/usr/local` (`/usr/local/bin`) instead of `/opt/homebrew`. Ensure automation tools over non-interactive SSH find Homebrew cleanly in `~/.zshenv` (`[NON-ROOT]`):

```bash
echo 'export PATH="/usr/local/bin:/usr/local/sbin:$PATH"' >> ~/.zshenv
```

> [!WARNING]
> Do not share `/opt/homebrew` symlinks or compiled `arm64` binaries with Intel hosts in shared dotfiles; inspect `$(brew --prefix)` dynamically inside scripts.

## Audit Legacy Kernel Extensions (kexts)

Intel Macs may still load third-party `.kext` drivers alongside modern `systemextensionsctl` extensions (`[NON-ROOT]` / `[ROOT]`):

```bash
kmutil showloaded --list-only | grep -v com.apple
systemextensionsctl list
```

## Intel Hardware and Thermal Diagnostics

Intel Macs throttle sharply when dust clogs heatsink fins or ambient rack temperatures rise (`[ROOT]`):

```bash
sudo powermetrics --samplers smc,cpu_power,thermal -n 1 -i 1000
pmset -g thermlog
```
