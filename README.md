# RF983 SENTINEL HOME

A lightweight, privacy-first home monitoring project by RF983 Creative Studios.

## Current stage

This repository is a static planning dashboard. It does not connect to sensors, cameras, Wi-Fi devices or notification services.

### House plan currently recorded
- Two floors.
- Ground floor: two halls, kitchen and work area.
- First floor: three bedrooms, balcony and terrace access.
- Four bathrooms are explicitly excluded from monitoring.
- Exact door/window sensor positions are not yet confirmed; the house needs a physical walkthrough first.

### Design principles
- Protect agreed entry points (doors and accessible windows), not private rooms.
- No cameras or motion monitoring in bedrooms or bathrooms.
- Any future camera must be openly installed in a household-approved shared/entrance area.
- Silent notifications; no siren is planned.
- Ask permission before using another household's Wi-Fi.
- Keep local event recording useful even when internet is unavailable, if the eventual hardware supports it.
- Mains electrical work must be handled by a qualified electrician.

## Planned development order
1. Confirm actual external doors, accessible windows and balcony/terrace access.
2. Choose a simple controller and magnetic contact sensors after checking Wi-Fi and power.
3. Build and test local event recording.
4. Add silent remote notifications only after the physical system works.
5. Consider an optional camera later; it is not required for the first version.

## Budget and implementation
The current stage costs ₹0 and uses no paid service. Hardware prices and the final bill of materials will be researched only after the physical layout is confirmed.

## Run and deploy

Static website: open `index.html` locally or deploy using GitHub Pages / Cloudflare Pages. No build step is required.

© RF983 Creative Studios.
