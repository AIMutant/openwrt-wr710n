# openwrt-wr710n

A small OpenWrt image with [Travelmate](https://openwrt.org/docs/guide-user/network/wifi/wifiextenders/travelmate) for the **TP-Link TL-WR710N v2.1**, built from the official OpenWrt 25.12.7 sources. OpenWrt still defines this router but no longer builds images for it.

> **Experimental.** Boots and runs on a v2.1; a Wi-Fi uplink with Travelmate and VPN are not tested yet. The 32 MB of RAM are far below what OpenWrt recommends today.

## Supported device

| Device | Hardware version | Flash / RAM |
|---|---|---|
| TP-Link TL-WR710N | **v2.1 only** (see the label on the router) | 8 MB / 32 MB |

Do not flash it on any other version or model.

## What is in the image

- LuCI (web interface) with Travelmate
- A start page **Travel** with links to the pages used on the road; it makes no requests of its own
- WireGuard
- zram swap, to stretch the small RAM

Left out to save space: PPPoE and the USB drivers.

## Get the image

From the [releases](../../releases): the images and their `sha256sums`. What changed: [CHANGELOG.md](CHANGELOG.md).

## Flash

1. Download the original TP-Link firmware for your router first, to have a way back.
2. Check the file: `sha256sum -c sha256sums --ignore-missing`
3. Connect by cable. From TP-Link's firmware upload the `…-factory.bin` on its firmware page; from an older OpenWrt use the `…-sysupgrade.bin` without keeping the settings.
4. Open `http://192.168.1.1`, set a root password, then set up Travelmate. Wi-Fi is off until you switch it on.

If it does not come up again, only TFTP recovery or a serial console helps.

## Limits

- Kernel modules cannot be added later from OpenWrt's package feeds: this image has its own kernel.
- Little flash is free for further packages.

## License

[GPL-2.0](LICENSE), as OpenWrt.
