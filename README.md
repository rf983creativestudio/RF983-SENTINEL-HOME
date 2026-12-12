# RF983 SENTINEL HOME

A lightweight, privacy-first home monitoring project by RF983 Mad Theory.

## Current stage

This repository is a static planning dashboard. It does not connect to sensors, cameras, Wi-Fi devices or notification services.

### House plan currently recorded
- Two floors.
- Ground floor: Hall 1, Bedroom 1, kitchen and work area.
- First floor: Hall 2, Bedrooms 2 and 3, balcony and terrace access.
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

## Proposed system architecture
- Begin with one magnetic contact sensor at the main entrance and one ESP32 controller as a proof of concept.
- Add only confirmed external doors and accessible windows after a physical walkthrough.
- Consider balcony / terrace access only where an actual outside-access door or gate exists.
- Keep the controller near the staircase only if a safe power point and reliable Wi-Fi are confirmed; the final location is not yet selected.
- Record events locally first, then add silent internet notifications after testing.
- The current website describes a design proposal, not a deployed or tested security system.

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

© RF983 Mad Theory.
