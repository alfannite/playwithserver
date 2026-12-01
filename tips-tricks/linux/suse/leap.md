# openSUSE Leap Tips & Tricks

> **Inherits from:** [Linux Base Tips & Tricks](../README.md) → [openSUSE Base Tips & Tricks](README.md)

openSUSE Leap enterprise point-release workflows: security-only patching (`zypper patch`), `wicked` vs `NetworkManager` handling, and AppArmor confinement tuning.

[← openSUSE Tips & Tricks](README.md) | [SUSE Images](../../../images/linux/suse/README.md) | [Home](../../../README.md)

## Contents

- [Security-Only Patching with zypper patch](#security-only-patching-with-zypper-patch)
- [Fix sudo targetpw Default on Fresh Leap](#fix-sudo-targetpw-default-on-fresh-leap)
- [Managing wicked vs NetworkManager](#managing-wicked-vs-networkmanager)

## Security-Only Patching with zypper patch

`[ROOT]`
```bash
sudo zypper list-patches --category security
sudo zypper --non-interactive patch --category security --dry-run
sudo zypper --non-interactive patch --category security
```

## Fix sudo targetpw Default on Fresh Leap

openSUSE defaults to `Defaults targetpw` in `/etc/sudoers`, causing `sudo` to demand the `root` password instead of the user's password. Override cleanly via drop-in:

`[ROOT]`
```bash
sudo tee /etc/sudoers.d/10-wheel >/dev/null <<'EOF'
%wheel ALL=(ALL:ALL) ALL
Defaults:%wheel !targetpw
EOF
sudo chmod 0440 /etc/sudoers.d/10-wheel
sudo visudo -c
```

## Managing wicked vs NetworkManager

Never run `wicked.service` and `NetworkManager.service` together. Inspect `/etc/sysconfig/network/ifcfg-*` via `wicked ifreload eth0` on traditional Leap servers, or migrate cleanly to `NetworkManager` via `yast2 lan`.
