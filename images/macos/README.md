# macOS Images (Tart OCI, IPSW & Full Installer)

> **Inherits from:** [Images Catalog Root](../README.md)

macOS image formats for Apple Silicon (`arm64`) and Intel virtualization: Cirrus Labs **Tart** prebuilt OCI VM images, Apple **IPSW** restore firmware files, and `softwareupdate` full installer bundles.

[← Images Catalog](../README.md) | [macOS Hub](../../macos/README.md) | [Home](../../README.md)

## Image & Provisioning Matrix

| Method / Image | Architecture | Format | Source / Command |
| --- | --- | --- | --- |
| **Tart macOS Sequoia Base** | Apple Silicon (`arm64`) | OCI VM Image (`Virtualization.framework`) | `tart clone ghcr.io/cirruslabs/macos-sequoia-base:latest mac-vm` |
| **Apple IPSW Restore Image** | Apple Silicon (`arm64`) | `.ipsw` firmware bundle | `tart create --from-ipsw=latest mac-vm` (or Apple CDN via [Tart](https://tart.run/)) |
| **Full macOS Installer App** | `arm64` / `x86_64` | `Install macOS.app` | `softwareupdate --fetch-full-installer` |
| **UTM Prebuilt / Custom VMs** | `arm64` / `x86_64` | `.utm` bundle (`VZ` / `QEMU`) | [mac.getutm.app](https://mac.getutm.app/) |

## Quick Tart VM Commands (Apple Silicon)

`[NON-ROOT]`
```bash
brew install cirruslabs/cli/tart

# Pull prebuilt macOS Sequoia image (includes Homebrew & auto-login)
tart clone ghcr.io/cirruslabs/macos-sequoia-base:latest sequoia-base
tart set sequoia-base --cpu 4 --memory 8192
tart run --no-graphics sequoia-base &
tart ip sequoia-base
```

> [!WARNING]
> Apple's macOS EULA and `Virtualization.framework` enforce a hard ceiling of **2 concurrent macOS guest VMs** per physical Apple Silicon Mac host (`VZErrorVirtualMachineLimitExceeded`).
