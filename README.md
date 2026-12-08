# Prinstant Releases

Official release builds of the Prinstant apps. This repository contains **only signed installers and update
manifests**; the source code is private.

## Download

The latest version of each app and up to five earlier ones. These lists are updated automatically after every
release.

<!-- downloads:start -->
**Prinstant Desktop (Windows):**
[Download the latest version](https://github.com/InstantBookIndia/prinstant-releases/releases/download/desktop-prod-channel/Prinstant-Desktop-Setup.exe)

| Version | Released | Download |
|---|---|---|
| 0.1.4 (latest) | 20 Nov 2026 | [Prinstant-Desktop_0.1.4_x64-setup.exe](https://github.com/InstantBookIndia/prinstant-releases/releases/download/desktop-v0.1.4/Prinstant-Desktop_0.1.4_x64-setup.exe) |
| 0.1.3 | 19 Nov 2026 | [Prinstant-Desktop_0.1.3_x64-setup.exe](https://github.com/InstantBookIndia/prinstant-releases/releases/download/desktop-v0.1.3/Prinstant-Desktop_0.1.3_x64-setup.exe) |
| 0.1.2 | 19 Nov 2026 | [Prinstant-Desktop_0.1.2_x64-setup.exe](https://github.com/InstantBookIndia/prinstant-releases/releases/download/desktop-v0.1.2/Prinstant-Desktop_0.1.2_x64-setup.exe) |
| 0.1.1 | 9 Nov 2026 | [Prinstant-Desktop_0.1.1_x64-setup.exe](https://github.com/InstantBookIndia/prinstant-releases/releases/download/desktop-v0.1.1/Prinstant-Desktop_0.1.1_x64-setup.exe) |

**PRINSTANT Kiosk (Ubuntu 26.04):**
[Download the latest version](https://github.com/InstantBookIndia/prinstant-releases/releases/download/kiosk-prod-channel/Prinstant-Kiosk-Setup.deb)

| Version | Released | Download |
|---|---|---|
| 1.0.8 (latest) | 8 Dec 2026 | [prinstant-kiosk-setup_1.0.8_amd64.deb](https://github.com/InstantBookIndia/prinstant-releases/releases/download/kiosk-v1.0.8/prinstant-kiosk-setup_1.0.8_amd64.deb) |
| 1.0.7 | 1 Dec 2026 | [prinstant-kiosk-setup_1.0.7_amd64.deb](https://github.com/InstantBookIndia/prinstant-releases/releases/download/kiosk-v1.0.7/prinstant-kiosk-setup_1.0.7_amd64.deb) |
| 1.0.6 | 1 Dec 2026 | [prinstant-kiosk-setup_1.0.6_amd64.deb](https://github.com/InstantBookIndia/prinstant-releases/releases/download/kiosk-v1.0.6/prinstant-kiosk-setup_1.0.6_amd64.deb) |
| 1.0.5 | 30 Nov 2026 | [prinstant-kiosk-setup_1.0.5_amd64.deb](https://github.com/InstantBookIndia/prinstant-releases/releases/download/kiosk-v1.0.5/prinstant-kiosk-setup_1.0.5_amd64.deb) |
| 1.0.4 | 23 Nov 2026 | [prinstant-kiosk-setup_1.0.4_amd64.deb](https://github.com/InstantBookIndia/prinstant-releases/releases/download/kiosk-v1.0.4/prinstant-kiosk-setup_1.0.4_amd64.deb) |
| 1.0.3 | 12 Nov 2026 | [prinstant-kiosk-setup_1.0.3_amd64.deb](https://github.com/InstantBookIndia/prinstant-releases/releases/download/kiosk-v1.0.3/prinstant-kiosk-setup_1.0.3_amd64.deb) |
<!-- downloads:end -->

## How updates work

Installed apps check this repository for updates: the desktop app when it opens, kiosks at night (12 AM and 6 AM).
Every installer is signed, and the app verifies the signature before installing, so an unsigned or modified file is
never installed.

| Release | Purpose |
|---|---|
| `desktop-vX.Y.Z` | A desktop app version |
| `desktop-prod-channel` | What shop PCs update to. Do not delete. |
| `kiosk-vX.Y.Z` | A kiosk app version |
| `kiosk-prod-channel` | What shop kiosks update to. Do not delete. |

Test builds are published separately to
[prinstant-releases-dev](https://github.com/InstantBookIndia/prinstant-releases-dev); this repository only holds the
builds for shops.

## Notes

- Releases are published automatically by CI. Do not upload or edit files here by hand.
- Support: contact Prinstant support.
