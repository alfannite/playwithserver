# Contributing to playwithserver

Standards, OS-inheritance layout rules, and validation checks for adding or updating guides, tips, image catalogs, and scripts.

[← Home](README.md)

## Editorial Standards

1. **Zero fluff:** Start directly with scope, inheritance metadata (`Inherits from:` when applicable), navigation, and actionable commands.
2. **No decorative emojis:** Rely on Markdown headings, tables, code blocks, GitHub alerts (`> [!WARNING]`, `> [!CAUTION]`, `> [!NOTE]`), and explicit text safety tags (`[ROOT]`, `[NON-ROOT]`, `[DESTRUCTIVE]`, `[REBOOT]`).
3. **Concrete tool entries:** Never list a tool with a bare one-line description. Include the exact install command for the target OS/distro, 2–4 real-world flags or usage examples, and at least one gotcha.
4. **Modern tooling first:** Prefer `ss` over `netstat`, `ip` over `ifconfig`, `dnf` over `yum`, `nftables`/`firewalld`/`ufw` over legacy `iptables` where applicable, `Get-NetTCPConnection` over `netstat.exe`, `scutil`/`networksetup` on macOS, and `launchctl bootstrap`/`bootout` over deprecated `launchctl load`/`unload`.
5. **No placeholders:** Do not submit `TODO`, `TBD`, or stub sections.

## Inheritance & Directory Convention

- **OS Runbooks (`<os>/<variant>/`):** Every directory includes a `README.md` hub plus four core runbooks (`01-bootstrap.md`, `02-tools.md`, `03-hardening.md`, `04-troubleshooting.md`).
- **Tips & Tricks (`tips-tricks/<os>/<family>/<derivative>.md`):** Keep tips isolated in `tips-tricks/` inheriting strictly from parent OS -> family -> derivative without duplicating parent content.
- **OS Images (`images/<os>/<family>/<derivative>.md`):** Organize `.iso`, `cloud-init`, `.qcow2`, `.img`, `.raw`, `.vhd`, `.ipsw`, and GSI links under `images/` matching the same OS -> derivative inheritance chain.

## Guide File Template

```markdown
# <Clear Technical Title>

> **Inherits from:** [Parent Guide](../README.md)

One-sentence scope describing what this guide covers and on which systems.

[← Back to Parent](../README.md) | [Home](../../README.md)

## Contents
(Include when the document has more than 4 H2 sections)

## Section Heading

`[ROOT]`
```bash
# Exact, tested command
```

> [!WARNING]
> Concrete failure mode or production edge case.
```

## Script Standards

- **Bash scripts (`.sh`):** Begin with `#!/usr/bin/env bash`, enforce `set -euo pipefail`, provide `--help`, validate arguments/privileges before mutating state, and carry executable permissions (`100755`).
- **PowerShell scripts (`.ps1`):** Include comment-based help (`.SYNOPSIS`, `.DESCRIPTION`, `.EXAMPLE`), `$ErrorActionPreference = 'Stop'`, and `-DryRun` / `-WhatIf` or confirmation safeguards for destructive steps.
- Register every new script in [scripts/README.md](scripts/README.md) with target OS, safety tags, and usage examples.

## Pre-PR Verification Checklist

```bash
# 1. Validate Bash script syntax
find scripts -name '*.sh' -exec bash -n {} +

# 2. Check for leftover placeholders
grep -rnE '\b(TODO|TBD)\b|add more here|similar to above' . --exclude-dir=.git --exclude=CONTRIBUTING.md

# 3. Verify executable bit on shell scripts in git index
git ls-files --stage scripts/ | grep '\.sh$'
```

> [!CAUTION]
> Always test hardening changes in a disposable VM or with a second open SSH session before submitting them. Hardening rules that silently drop container bridge traffic (`docker0`, `cni0`, `flannel.1`) or lock out non-root SSH administrators will be rejected.
