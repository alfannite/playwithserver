# Apple Silicon (M1–M4) Tips & Tricks

> **Inherits from:** [macOS Base Tips & Tricks](README.md)

Apple Silicon (`arm64`) architecture specifics: verifying native vs Rosetta 2 shells, preventing `launchd` from pinning daemons to Efficiency (E) cores, non-root power/thermal telemetry via `macmon`, and Virtualization.framework VM limits.

[← macOS Tips & Tricks](README.md) | [macOS Images](../../images/macos/README.md) | [Home](../../README.md)

## Contents

- [Verify Native arm64 vs Rosetta 2 Execution](#verify-native-arm64-vs-rosetta-2-execution)
- [Prevent launchd E-Core Throttling with ProcessType](#prevent-launchd-e-core-throttling-with-processtype)
- [Non-Root Power and Thermal Telemetry (macmon)](#non-root-power-and-thermal-telemetry-macmon)
- [Virtualization.framework 2-macOS-VM Cap](#virtualizationframework-2-macos-vm-cap)

## Verify Native arm64 vs Rosetta 2 Execution

Apple Silicon places native Homebrew in `/opt/homebrew/bin`. Running a terminal under Rosetta 2 causes `uname -m` to report `x86_64`, tricking scripts into `/usr/local`. Verify cleanly:

`[NON-ROOT]`
```bash
uname -m
sysctl -n sysctl.proc_translated   # 0 = native arm64, 1 = Rosetta 2
```

Remember to also add `export PATH="/opt/homebrew/bin:/opt/homebrew/sbin:$PATH"` inside `~/.zshenv` so non-interactive SSH commands find Homebrew binaries.

## Prevent launchd E-Core Throttling with ProcessType

`launchd` defaults background jobs to `ProcessType: Background`, which pins them to Apple Silicon Efficiency (E) cores under load. For latency-sensitive daemons, set `Interactive` or `Standard` in the plist:

```xml
<key>ProcessType</key>
<string>Interactive</string>
```

## Non-Root Power and Thermal Telemetry (macmon)

Built-in `powermetrics` requires `sudo`. Use `macmon` (reads Apple Silicon IOReport channels) for continuous non-root CPU/GPU/ANE wattage and thermal monitoring:

`[NON-ROOT]` / `[ROOT]`
```bash
brew install macmon
macmon

# One-shot built-in root telemetry snapshot [ROOT]
sudo powermetrics --samplers cpu_power,gpu_power,thermal -n 1 -i 1000
```

## Virtualization.framework 2-macOS-VM Cap

Apple's macOS EULA and `Virtualization.framework` allow at most **2 concurrent macOS guest VMs** per physical Apple Silicon host (`VZErrorVirtualMachineLimitExceeded`) via Tart, UTM, or Lume. Linux VMs (Colima, OrbStack, Lima) using `--vm-type vz --vz-rosetta` have no 2-VM cap.
