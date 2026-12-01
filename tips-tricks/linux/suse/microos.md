# openSUSE MicroOS Tips & Tricks

> **Inherits from:** [Linux Base Tips & Tricks](../README.md) → [openSUSE Base Tips & Tricks](README.md) → [Tumbleweed](tumbleweed.md)

Immutable container-host workflows for openSUSE MicroOS: chaining `transactional-update --continue`, Podman Quadlets over host installs, ephemeral `toolbox` debugging, and `combustion` + `rebootmgr`.

[← openSUSE Tips & Tricks](README.md) | [SUSE Images](../../../images/linux/suse/README.md) | [Home](../../../README.md)

## Contents

- [Chaining Multiple Transactional Edits Without Rebooting](#chaining-multiple-transactional-edits-without-rebooting)
- [Prefer Podman Quadlets Over Host Package Installs](#prefer-podman-quadlets-over-host-package-installs)
- [Ad-Hoc Debugging Tools via toolbox](#ad-hoc-debugging-tools-via-toolbox)
- [Maintenance Windows with rebootmgr](#maintenance-windows-with-rebootmgr)

## Chaining Multiple Transactional Edits Without Rebooting

Running two separate `transactional-update` commands without rebooting discards the first command's changes unless you chain with `--continue`:

`[ROOT]`
```bash
sudo transactional-update pkg in --no-recommends wireguard-tools
sudo transactional-update --continue shell
```

## Prefer Podman Quadlets Over Host Package Installs

Keep the read-only host minimal and run services via Quadlet `.container` unit files in `/etc/containers/systemd/`:

`[ROOT]`
```ini
# /etc/containers/systemd/caddy.container
[Unit]
Description=Caddy Reverse Proxy
After=network-online.target

[Container]
Image=docker.io/library/caddy:2-alpine
AutoUpdate=registry
PublishPort=80:80
PublishPort=443:443
Volume=/srv/caddy/Caddyfile:/etc/caddy/Caddyfile:ro,Z
Volume=/srv/caddy/data:/data:Z

[Service]
Restart=always

[Install]
WantedBy=multi-user.target
```

```bash
sudo systemctl daemon-reload
sudo systemctl start caddy.service
sudo systemctl enable --now podman-auto-update.timer
```

## Ad-Hoc Debugging Tools via toolbox

Instead of polluting the immutable rootfs with `tcpdump` or compilers, spawn an ephemeral debug container:

`[NON-ROOT]`
```bash
toolbox -u
# Inside toolbox: zypper in tcpdump mtr bind-utils
```

## Maintenance Windows with rebootmgr

`[ROOT]`
```bash
sudo rebootmgrctl set-strategy maint-window
sudo rebootmgrctl set-window 03:00 1h
sudo systemctl enable --now transactional-update.timer rebootmgr.service
sudo rebootmgrctl status
```
