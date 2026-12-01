# Windows Workstation Tips & Tricks

> **Inherits from:** [Windows Base Tips & Tricks](README.md)

Admin workflow optimizations for Windows 10/11 Pro and Enterprise: Windows Terminal Quake mode & pane splits, `gsudo` vs native `sudo.exe`, WinSxS & hibernation cleanup, targeted Defender cache exclusions, and built-in diagnostic reports.

[← Windows Tips & Tricks](README.md) | [Workstation Hub](../../windows/workstation/README.md) | [Home](../../README.md)

## Contents

- [Windows Terminal Quake Mode and Split Panes](#windows-terminal-quake-mode-and-split-panes)
- [Inline Elevation with gsudo vs Native Windows 11 sudo](#inline-elevation-with-gsudo-vs-native-windows-11-sudo)
- [Storage, WinSxS, and Pagefile Hygiene](#storage-winsxs-and-pagefile-hygiene)
- [Targeted Defender Exclusions for Build Caches](#targeted-defender-exclusions-for-build-caches)
- [Hidden Built-In System Diagnostics](#hidden-built-in-system-diagnostics)

## Windows Terminal Quake Mode and Split Panes

Launch Quake drop-down mode with `wt -w _quake` (`Win + \``). Essential keybindings (`[NON-ROOT]`):

| Shortcut | Action |
| --- | --- |
| `Alt + Shift + D` | Auto-split active pane vertically/horizontally |
| `Alt + Shift + Plus` / `Minus` | Explicit vertical / horizontal split |
| `Alt + Arrow Keys` | Navigate between panes |
| `Ctrl + Shift + W` | Close active pane |
| `Ctrl + Shift + P` | Command Palette (broadcast input, export buffer, rename tab) |

## Inline Elevation with gsudo vs Native Windows 11 sudo

`[NON-ROOT]`
```powershell
winget install --id gerardog.gsudo --source winget --accept-package-agreements --accept-source-agreements

gsudo Restart-Service ssh-agent
gsudo { Get-NetFirewallRule -Direction Inbound -Enabled True | Measure-Object }
```

> [!WARNING]
> Windows 11 24H2 ships a native `sudo.exe` (`Settings -> System -> For developers -> Enable sudo`, `sudo config --enable normal`). Pick either native `sudo` or `gsudo` intentionally rather than aliasing both simultaneously.

## Storage, WinSxS, and Pagefile Hygiene

`[ROOT]`
```powershell
# Reclaim 12-32 GB by disabling hibernation on always-plugged desktops
powercfg /hibernate off
# Or reduce hiberfil.sys to 40% RAM while keeping Fast Startup:
# powercfg /h /type reduced

# Analyze and purge superseded WinSxS components
DISM /Online /Cleanup-Image /AnalyzeComponentStore
DISM /Online /Cleanup-Image /StartComponentCleanup

# Quick PowerShell folder size summary on C:\
Get-ChildItem C:\ -Directory -ErrorAction SilentlyContinue | ForEach-Object {
    $bytes = (Get-ChildItem $_.FullName -Recurse -File -ErrorAction SilentlyContinue | Measure-Object Length -Sum).Sum
    [PSCustomObject]@{ Folder = $_.FullName; SizeGB = [math]::Round($bytes / 1GB, 2) }
} | Sort-Object SizeGB -Descending | Format-Table -AutoSize
```

## Targeted Defender Exclusions for Build Caches

Use Windows 11 23H2+ **Dev Drive** (ReFS with Defender Performance Mode) or narrow exclusions strictly to trusted package caches—never exclude `Downloads` or `C:\Users`:

`[ROOT]`
```powershell
Add-MpPreference -ExclusionPath "$env:USERPROFILE\.cargo", "$env:USERPROFILE\go\pkg"
```

## Hidden Built-In System Diagnostics

| Command | Utility | What It Reveals |
| --- | --- | --- |
| `powercfg /batteryreport /output C:\Temp\battery.html` | Battery Report | Design vs full-charge capacity, wear level |
| `powercfg /sleepstudy /output C:\Temp\sleep.html` | Modern Standby Study | Which driver/app drained battery during sleep |
| `perfmon /rel` | Reliability Monitor | Visual timeline of app crashes, drivers, BSODs |
| `perfmon /report` | System Diagnostics Report | 60-second CPU, disk, network, and service audit |
| `pktmon comp list` | Packet Monitor | Packet drops across virtual switches, NICs, filters |
| `bcdedit /enum` | Boot Configuration Data | Hypervisor launch type and boot entries |
