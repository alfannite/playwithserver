# macOS / Darwin Base Tips & Tricks

Shared Darwin/macOS `launchd` templates, file descriptor limits, APFS copy-on-write cloning, `defaults` ergonomics, `/etc/resolver` split-DNS, Packet Filter (`pf`) port forwarding, `tcpdump pktap` process tagging, and System Keychain trust workflows **inherited by Apple Silicon, Intel, and Mac Server setups**.

[← All Tips & Tricks](../README.md) | [macOS Hub](../../macos/README.md) | [Home](../../README.md)

## Derivatives Inheriting From This Guide

- [Apple Silicon (M1–M4)](apple-silicon.md) (`/opt/homebrew`, Rosetta 2 checks, `ProcessType` E-core avoidance, `macmon` telemetry, 2-macOS-VM cap)
- [Intel Mac (x86_64)](intel.md) (`/usr/local` prefix, legacy kexts, SMC/NVRAM reset notes)
- [Headless 24/7 Mac Server](mac-server.md) *(inherits macOS Base + Silicon/Intel: FileVault `authrestart` vs split encrypted `ServerVault`, NVMe keepalive, HDMI dummy plug, UPS `pmset`)*

## Contents

- [Production launchd System Daemon Template](#production-launchd-system-daemon-template)
- [File Descriptor and Process Limits](#file-descriptor-and-process-limits)
- [APFS Space Reclamation and Sparse Clones](#apfs-space-reclamation-and-sparse-clones)
- [Split-Horizon DNS with /etc/resolver and mDNSResponder](#split-horizon-dns-with-etcresolver-and-mdnsresponder)
- [Packet Filter Port Forwarding and SSH Rate Limiting](#packet-filter-port-forwarding-and-ssh-rate-limiting)
- [Process-Aware Packet Capture and Certificate Trust](#process-aware-packet-capture-and-certificate-trust)
- [High-Value defaults Tweaks and Service Users](#high-value-defaults-tweaks-and-service-users)

## Production launchd System Daemon Template

Never background processes with `&` or `daemonize` under `launchd`; `launchd` expects foreground processes and respawns forked exits endlessly.

`[ROOT]` (`/Library/LaunchDaemons/com.example.exporter.plist`)
```xml
<?xml version="1.0" encoding="UTF-8"?>
<!DOCTYPE plist PUBLIC "-//Apple//DTD PLIST 1.0//EN"
  "http://www.apple.com/DTDs/PropertyList-1.0.dtd">
<plist version="1.0">
<dict>
  <key>Label</key>
  <string>com.example.exporter</string>
  <key>ProgramArguments</key>
  <array>
    <string>/opt/homebrew/bin/node_exporter</string>
    <string>--web.listen-address=127.0.0.1:9100</string>
  </array>
  <key>UserName</key>
  <string>_exporter</string>
  <key>GroupName</key>
  <string>_exporter</string>
  <key>RunAtLoad</key>
  <true/>
  <key>KeepAlive</key>
  <dict><key>SuccessfulExit</key><false/></dict>
  <key>ThrottleInterval</key>
  <integer>10</integer>
  <key>WorkingDirectory</key>
  <string>/var/empty</string>
  <key>StandardOutPath</key>
  <string>/var/log/node_exporter.log</string>
  <key>StandardErrorPath</key>
  <string>/var/log/node_exporter.err.log</string>
</dict>
</plist>
```

```bash
plutil -lint /Library/LaunchDaemons/com.example.exporter.plist
sudo chown root:wheel /Library/LaunchDaemons/com.example.exporter.plist
sudo chmod 644 /Library/LaunchDaemons/com.example.exporter.plist
sudo launchctl bootstrap system /Library/LaunchDaemons/com.example.exporter.plist
```

## File Descriptor and Process Limits

macOS defaults to a low soft limit (`256` open files). Raise limits dynamically and persist via `/Library/LaunchDaemons/limit.maxfiles.plist` (`[ROOT]`):

```bash
launchctl limit maxfiles
sysctl kern.maxfiles kern.maxfilesperproc
sudo launchctl limit maxfiles 65536 524288
```

> [!WARNING]
> Setting `maxfiles` to `unlimited` fails silently on modern macOS. Always supply explicit numeric soft and hard values (e.g., `65536 524288`).

## APFS Space Reclamation and Sparse Clones

`[NON-ROOT]`
```bash
# Instant Copy-on-Write APFS clone (zero extra blocks until modified)
cp -c /Volumes/Data/base-ubuntu.img /Volumes/Data/test-ubuntu.img

# Stop Finder from writing .DS_Store files on network/USB shares
defaults write com.apple.desktopservices DSDontWriteNetworkStores -bool true
defaults write com.apple.desktopservices DSDontWriteUSBStores -bool true

# Prevent macOS tar from embedding AppleDouble ._* metadata files
COPYFILE_DISABLE=1 tar -czf release.tar.gz ./dist/

# Inspect APFS purgeable space and local snapshots hidden from df -h
diskutil apfs list | grep -E "Capacity|Snapshot|Purgeable"
tmutil listlocalssnapshotdates / 2>/dev/null || tmutil listlocalsnapshotdates /
```

## Split-Horizon DNS with /etc/resolver and mDNSResponder

`mDNSResponder` natively routes domains configured under `/etc/resolver/<domain>` (`[ROOT]`):

```bash
sudo mkdir -p /etc/resolver
sudo tee /etc/resolver/internal.lan >/dev/null <<'EOF'
nameserver 192.168.10.53
search_order 1
timeout 3
EOF

scutil --dns | grep -A 6 "internal.lan"
dscacheutil -q host -a name db.internal.lan

# Flush DNS cache and inspect mDNSResponder state
sudo dscacheutil -flushcache && sudo killall -HUP mDNSResponder
```

> [!WARNING]
> `dig` and `nslookup` ignore `/etc/resolver/` completely. Always test macOS native DNS resolution with `dscacheutil -q host -a name <fqdn>`.

## Packet Filter Port Forwarding and SSH Rate Limiting

Redirect privileged ports (`443 -> 8443`) to unprivileged services in `/etc/pf.anchors/com.local.rdr`:

```text
rdr pass on en0 inet proto tcp from any to any port 443 -> 127.0.0.1 port 8443
rdr pass on lo0 inet proto tcp from any to 127.0.0.1 port 443 -> 127.0.0.1 port 8443
```

Rate-limit SSH brute-force attempts in a filter anchor:

```text
table <ssh_bruteforce> persist
block drop in quick from <ssh_bruteforce>
pass in quick proto tcp to any port 22 flags S/SA keep state \
  (max-src-conn 10, max-src-conn-rate 6/60, overload <ssh_bruteforce> flush global)
```

> [!WARNING]
> PF strictly requires translation rules (`nat-anchor`, `rdr-anchor`) to appear **above** filter rules (`anchor`, `pass`, `block`) in `/etc/pf.local.conf`. Always dry-run with `sudo pfctl -vnf /etc/pf.local.conf`.

## Process-Aware Packet Capture and Certificate Trust

`[ROOT]`
```bash
# Capture HTTPS SYN packets tagged with Process Name and PID via Apple pktap
sudo tcpdump -i pktap,all -k NP -n 'tcp[tcpflags] & tcp-syn != 0 and port 443'
sudo tcpdump -i pktap,en0 -k NP -Q 'proc=curl' -n

# Prioritize wired Ethernet above Wi-Fi in service order
sudo networksetup -ordernetworkservices "Ethernet" "Wi-Fi" "Thunderbolt Bridge"

# Trust an internal Root CA in macOS System Keychain
sudo security add-trusted-cert -d -r trustRoot -k /Library/Keychains/System.keychain /path/to/internal-ca.crt
```

## High-Value defaults Tweaks and Service Users

`[NON-ROOT]` / `[ROOT]`
```bash
# Finder extensions, hidden files, clean quotes/dashes, screenshots [NON-ROOT]
defaults write NSGlobalDomain AppleShowAllExtensions -bool true
defaults write com.apple.finder AppleShowAllFiles -bool true
defaults write NSGlobalDomain NSAutomaticQuoteSubstitutionEnabled -bool false
defaults write NSGlobalDomain NSAutomaticDashSubstitutionEnabled -bool false
killall Finder

# Clipboard & Spotlight terminal shortcuts [NON-ROOT]
tr -d '\n' < ~/.ssh/id_ed25519.pub | pbcopy
pbpaste | jq '.'
mdfind "kMDItemFSName == '*.plist' && kMDItemContentModificationDate >= \$time.today(-7)"

# Create a non-login service user (UID 200-499) via dscl [ROOT]
dscl . -list /Users UniqueID | awk '$2 >= 200 && $2 < 500' | sort -k2 -n
sudo dscl . -create /Groups/_exporter PrimaryGroupID 390
sudo dscl . -create /Users/_exporter UniqueID 390
sudo dscl . -create /Users/_exporter PrimaryGroupID 390
sudo dscl . -create /Users/_exporter UserShell /usr/bin/false
sudo dscl . -create /Users/_exporter NFSHomeDirectory /var/empty
```
