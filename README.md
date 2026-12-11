# RF983 SENTINEL HOME

**A privacy-conscious, camera-optional home monitoring project by RF983 Creative Studios.**

> Current release: **0.1.0 — Control Centre Prototype**

## Current status

This repository currently contains a front-end prototype. The dashboard uses simulated door/window events only. It does **not** connect to physical sensors, ESP32 hardware, cameras, or a live alert service. Do not rely on it for real-world security or emergency response.

## Prototype features

- Responsive desktop and mobile dashboard.
- Ground-floor and first-floor entry-point overview.
- Simulated open/close controls for eight configurable demo points.
- Browser-local activity history and CSV export.
- Optional browser notifications, requested only after the user presses the notification control.
- Device status placeholders for future ESP32, contact sensors, and camera integration.
- No siren and no hidden-surveillance features.

## Run locally

Open `index.html` in a modern browser, or serve the repository folder with any simple static web server. Browser notifications generally require HTTPS or localhost.

## Deploy

The project is static and can be hosted on GitHub Pages or Cloudflare Pages. No build step or paid service is required for this prototype.

## Planned development

1. Validate the dashboard and simulated event workflow.
2. Design a documented device/event API for a future ESP32 controller.
3. Add authenticated, secure event delivery and real notification infrastructure.
4. Integrate physical door contacts and power/connectivity health monitoring.
5. Consider an openly installed camera in an agreed shared area, with independent access and recording.

## Privacy and safety principles

- Monitoring should be openly disclosed and agreed with household members.
- Cameras, if added, must not cover bedrooms, bathrooms, or other private spaces.
- The first version is silent: no siren or audible alarm.
- Do not connect devices to a network without its owner's permission.
- Mains electrical work must be handled by a qualified electrician.
- Keep credentials and private network details out of this public repository.

© RF983 Creative Studios.
