---
title: Building Bloom Island for Ubuntu GNOME
slug: building-bloom-island-ubuntu-gnome
date: 2026-12-31
description: How I adapted Bloom's dynamic island for Ubuntu 26.04, GNOME Shell 50, and Wayland using a GNOME extension and Quickshell.
seoTitle: Dynamic Island for Ubuntu GNOME | Saaiil Basnet
seoDescription: A look at the GNOME Shell bridge, Quickshell interface, desktop controls, panel restoration, and Debian packaging behind Dynamic Island for Ubuntu.
published: true
image: ''
image_alt: ''
---

I wanted a compact control at the top of my Ubuntu desktop that could expand into useful panels without keeping the full-width GNOME bar in view. Bloom for Linux already had an island design with animations and panels, so I adapted its Quickshell interface for Ubuntu 26.04, GNOME Shell 50, and Wayland.

This port installs the island only. It leaves the desktop dock in place. The work is on the [`feat/ubuntu-island` branch of my Bloom repository](https://github.com/saaiilbasnet/bloom/tree/feat/ubuntu-island).

## Two parts of one island

A GNOME Shell extension bridges the desktop and Quickshell. It starts Quickshell, positions the island at the top of each monitor, and hides GNOME's panel once the island is running. The Quickshell interface draws the island, animates its compact and expanded states, displays panels, and handles input.

The extension also writes monitor, workspace, and window information to a state file in the user's runtime directory. Quickshell reads that state to react to overlapping and fullscreen windows.

## The panel had to give its space back

Hiding the visible GNOME bar alone left a reserved strip at the top of the screen. The bridge has to manage both the panel's visibility and its screen reservation. When the extension is disabled or the island process exits, it restores the original panel and reservation without changing the user's panel settings.

Positioning needed similar coordination. The extension watches Quickshell's island windows and places them at the top center of their monitors. This port runs Quickshell through XWayland, so the window behavior still needs testing in real GNOME Wayland sessions.

## Panels and Ubuntu controls

The island includes Bloom's spring animations, music controls and visual effects, a clock and calendar, weather, device information, and a Command Center. The weather widget can show local temperature beside the clock; its Open-Meteo service refreshes while the widget is enabled. Mouse-wheel and touchpad scrolling can cycle through panels.

I connected the Command Center to Ubuntu's desktop services. Wi-Fi uses NetworkManager, battery information comes from UPower, and brightness uses brightnessctl. It also provides Bluetooth, audio, power saver, and Do Not Disturb controls. Display and Settings open GNOME's tools, Task Manager opens a system monitor, and Power presents session actions.

## Packaging and current status

The repository packages the extension and Quickshell files together as a `.deb`. The version is read from `package.blood`; `build-deb.sh` currently produces `bloom-island_0.2.7_all.deb`. The Debian package declares the GNOME, Quickshell, Qt, and system-tool dependencies.

To try it, clone the [project branch](https://github.com/saaiilbasnet/bloom/tree/feat/ubuntu-island), run `build-deb.sh`, install the generated package with `apt`, then log out and back in so GNOME discovers the extension. Enable `bloom-island@saaiilbasnet.github.io` to start the island. Disabling it restores the GNOME bar.

The repository includes checks for the bridge's JavaScript, window geometry and state handling, weather logic, and the Debian package build. The package builds and those automated checks pass. This is still an experimental GNOME Shell 50 port: fullscreen behavior, touchpad input, and panel actions need broader live testing across Ubuntu hardware and display setups.

The Quickshell island is adapted from Bloom for Linux 1.3.0 by the Bloom for Linux contributors. The adapted source retains its GPLv3 license, attribution, and third-party notices. The GNOME bridge is the Ubuntu-specific part of this project.
