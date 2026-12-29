# Changelog

## Unreleased

### New

- A start page **Travel** (*TravelWrt Lite*) with links to the Wi-Fi uplink, the Wi-Fi, VPN, devices and system pages. Static, no requests of its own

## v25.12.7-wr710n.1-rc1

First image for the TP-Link TL-WR710N v2.1: OpenWrt 25.12.7 with LuCI, Travelmate, WireGuard and zram swap. Not yet tested on the router.

### Breaking changes

- None.

### New

- Factory and sysupgrade images for the TL-WR710N **v2.1**; PPPoE and the USB drivers are left out to save space

### Known issues

- Not tested on hardware: booting, Wi-Fi, Travelmate and memory use
- 32 MB of RAM are far below what OpenWrt recommends; about 1 MB of flash is left
- Kernel modules cannot be added from OpenWrt's package feeds
