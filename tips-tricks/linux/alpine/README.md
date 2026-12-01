# Alpine Linux Tips & Tricks

> **Inherits from:** [Linux Base Tips & Tricks](../README.md) *(overrides `systemd` with **OpenRC** and `glibc` with **`musl`**)*

Practical workflows for `/etc/apk/world`, `@testing` repository pinning, `musl` libc quirks, BusyBox vs GNU traps, OpenRC `supervise-daemon`, `lbu` diskless workflows, and clean release upgrades.

[← Linux Tips & Tricks](../README.md) | [Alpine Hub](../../../linux/alpine/README.md) | [Home](../../../README.md)

## Contents

- [Declarative Package Management with /etc/apk/world](#declarative-package-management-with-etcapkworld)
- [Pinning edge/testing Packages Safely](#pinning-edgetesting-packages-safely)
- [musl libc Quirks and Workarounds](#musl-libc-quirks-and-workarounds)
- [BusyBox Ash and Coreutils Flag Differences](#busybox-ash-and-coreutils-flag-differences)
- [OpenRC Tuning and Service Supervision](#openrc-tuning-and-service-supervision)
- [Diskless Mode (lbu) Best Practices](#diskless-mode-lbu-best-practices)
- [In-Place Major Release Upgrades](#in-place-major-release-upgrades)

## Declarative Package Management with /etc/apk/world

Every explicitly installed package is recorded as a line in `/etc/apk/world`. Removing an entry and running `apk fix` converges the host declaratively:

```sh
# Inspect explicitly requested packages [NON-ROOT]
cat /etc/apk/world

# Install with a version constraint [ROOT]
apk add 'nginx<1.28'

# Reconcile dependencies after editing /etc/apk/world [ROOT]
apk fix
apk cache clean
```

## Pinning edge/testing Packages Safely

Tag edge repositories in `/etc/apk/repositories` so `apk` pulls from them **only** when explicitly requested with `@tag`:

`[ROOT]`
```sh
cat <<'EOF' >> /etc/apk/repositories
@edge https://dl-cdn.alpinelinux.org/alpine/edge/community
@testing https://dl-cdn.alpinelinux.org/alpine/edge/testing
EOF

apk update
apk add some-new-cli@testing
```

> [!WARNING]
> If a `@testing` package depends on a newer `musl` or `libssl` ABI present only in `edge/main`, `apk` refuses to satisfy constraints. Prefer standalone Go/Rust static tools from `@testing` rather than C++ libraries tightly coupled to `edge/main`.

## musl libc Quirks and Workarounds

| Area | `glibc` Behavior | `musl` Behavior | Operational Fix |
| --- | --- | --- | --- |
| DNS queries | Sequential failover across `nameserver` lines | Queries all `nameserver` entries in parallel, accepts first `NXDOMAIN` | Point `/etc/resolv.conf` at a single local forwarder (`unbound`/`dnsmasq`/CoreDNS) |
| DNS `ndots` | Respects `options ndots:N`, `rotate`, `single-request` | Supports `search` & `ndots` (v1.2.4+ TCP fallback); K8s `ndots:5` multiplies queries | Use trailing dots (`api.internal.`) or `ndots:2` in pod spec |
| Default thread stack | 8 MB (`ulimit -s`) | **128 KB** default per pthread | Set runtime env (`RUST_MIN_STACK`, `RUBY_THREAD_VM_STACK_SIZE`) |
| Prebuilt glibc binaries | Runs natively | Fails with `sh: ./app: not found` | Build static/musl binary, or `apk add gcompat libstdc++` as last resort |
| Timezones & Locales | Bundled | No zoneinfo or locales by default | `apk add tzdata musl-locales` |

## BusyBox Ash and Coreutils Flag Differences

| Command | GNU / Bash Expectation | BusyBox Behavior | Fix |
| --- | --- | --- | --- |
| `/bin/sh` | `[[ ]]`, bash arrays | POSIX `ash` (no bash arrays) | Write POSIX `sh` or `apk add bash` |
| `grep -P` | Perl regex (`-P`) | Unsupported | `apk add grep` or `grep -E` |
| `tar --zstd` | Built-in zstd | Unsupported | `apk add tar zstd` |
| `ps auxf` | GNU process tree | Ignores GNU/BSD flags | `apk add procps-ng` |
| `date -d` | Flexible date parsing | Strict ISO/epoch only | `apk add coreutils` |

## OpenRC Tuning and Service Supervision

Override service env vars in `/etc/conf.d/<service>` (never `/etc/init.d/<service>`). Enable parallel startup and automatic crash supervision:

`[ROOT]`
```sh
sed -i \
  -e 's/^#rc_parallel="NO"/rc_parallel="YES"/' \
  -e 's/^#rc_logger="NO"/rc_logger="YES"/' \
  /etc/rc.conf

cat <<'EOF' >> /etc/conf.d/caddy
supervisor="supervise-daemon"
respawn_delay=5
respawn_max=10
respawn_period=60
EOF

rc-service caddy restart
```

## Diskless Mode (lbu) Best Practices

`[ROOT]`
```sh
# Keep up to 3 historical .apkovl backups on media
sed -i 's/^#BACKUP_LIMIT=.*/BACKUP_LIMIT=3/' /etc/lbu/lbu.conf

# Exclude volatile runtime files under /etc
lbu exclude /etc/resolv.conf
ls -lh /media/*/*.apkovl.tar.gz
```

## In-Place Major Release Upgrades

`[ROOT]` `[REBOOT]`
```sh
sed -i 's/v3\.23/v3.24/g' /etc/apk/repositories
apk update
apk upgrade --available
find /etc -name '*.apk-new'
sync && reboot
```
