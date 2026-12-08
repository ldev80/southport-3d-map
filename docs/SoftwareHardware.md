# Software & Hardware

## Current Software Dependencies (index.html)

| Software | License | Internet Required? |
|---|---|---|
| CesiumJS 1.140 | Apache 2.0 | No (can self-host) |
| Google Photorealistic 3D Tiles | Google Maps ToS | Yes (streamed from Google) |
| Google Fonts (Jost) | SIL Open Font License | No (can self-host) |

Cesium Ion is **not used** — tiles come directly from Google's API.

Once Google tiles are replaced with our own 3D models, the entire project can run offline with no API keys, no internet, and no paid licensing.

## Standalone App Packaging

The project can run as a standalone app rather than in a browser using:

- **Electron** (MIT) — bundles Chromium. Larger binary (~150MB+).
- **Tauri** (MIT/Apache 2.0) — uses OS native webview. Smaller binary (~10-15MB).

Both are free for commercial use with no internet required at runtime.

Note: both still use a browser engine under the hood (Chromium or system webview), so WebGL performance is the same as running in a browser. Going fully native would require rebuilding in a game engine (Unity, Unreal, Godot).

## Kiosk Mode

### Software Lockdown
- **iPad** — Guided Access, or Apple Configurator for permanent setup
- **Android** — Lock Task Mode / Samsung Knox
- **Windows** — Assigned Access (single app kiosk)
- **Linux** — Minimal install booting straight into fullscreen app

### Auto-Recovery
- **Deep Freeze / reboot-to-restore** — reverts to known good state on every reboot
- **Read-only filesystem** (Linux) — nothing persists
- **Scheduled reboot** — daily power cycle via timer plug or cron job

### Physical
- Disable USB in BIOS
- BIOS password
- Locked enclosure for the device
- Hardwired power with timer plug for scheduled resets

## Tablet Recommendations

For prototype demonstration running a CesiumJS 3D scene.

### Apple (recommended)
**iPad Air (M1, 10.9")** — M1 GPU handles WebGL comfortably. Safari has the best WebGL/3D rendering performance of any tablet browser.

### Android
**Samsung Galaxy Tab S9** (Snapdragon 8 Gen 2) — closest performance match to the M1. 128GB base storage with microSD expansion. Samsung Knox for kiosk lockdown. Android WebGL performance in browsers is a step behind Safari.

## Museum Kiosk Hardware

### Form Factor
Wall-mounted angled touchscreen kiosk with built-in speakers, lockable enclosure, key access for maintenance. Screen size 22–27".

Reference: `_resources/hardware/PXL_20260925_103921914.jpg` (Titanic Belfast installation).

### Off-the-Shelf Suppliers

| Supplier | Product | Screen | Price (approx) | Notes |
|---|---|---|---|---|
| W-Co (UK) | Angled Self-Service Kiosk | 22" / 27" | ~£2,050–£2,160 | Wall-mount or floor stand, lockable front door |
| Advanced Kiosks | Wall-Mounted Touchscreen | Various | Contact for quote | Removable PC module, tamper-proof mount |
| Advanced Kiosks | Compact Power | 17" | Contact for quote | Stainless steel front, amplified speakers, two-key lock |
| Touch Screen Kiosk Systems (UK) | Wall Mounted Kiosk | 22" | Contact for quote | Mild steel, custom powder-coat colour |
| Blackbox AV (UK) | Museum Kiosks | 22–32" | ~£3,700–£5,850 | Museum/heritage specialist |
| InterpretationShop (UK) | Modern 32" Free-Standing | 32" | ~£2,720–£3,306 | Used in Hull & East Riding Museum |

### Bespoke vs Off-the-Shelf
Most museum installations use bespoke enclosures fabricated to fit the exhibition design. The metalwork (angled steel/aluminium enclosure, speaker grilles, key-access panel) is straightforward for any sheet metal fabrication shop. A commercial touchscreen and mini PC are fitted inside.

### Cost Estimates

| Route | Estimate |
|---|---|
| Off-the-shelf kiosk (22–27") | £2,000–£3,500 |
| Bespoke enclosure + screen + mini PC | £2,500–£5,000 |
| Full bespoke (museum-grade, installed) | £5,000–£15,000 |

### Mini PC (if separate from screen)
For a CesiumJS WebGL scene at 1080p, modern integrated graphics are sufficient.

| Option | Key Spec | Approx Price |
|---|---|---|
| Entry mini PC (Ryzen + Radeon integrated) | Radeon 890M iGPU, 16–32GB RAM | ~£480–500 |
| GEEKOM A9 Max | Radeon 890M, eGPU-ready | ~£500–600 |
| Minisforum AtomMan G1 Pro | RTX 5060, Ryzen 9 (overkill) | ~£800+ |

## Project Area

The mapped area covers approximately:
- **678,000 m²** (68 hectares / 0.68 km²)
- **~1.2 km × 1.2 km** bounding box
- 64GB storage is sufficient for bundled 3D data at this scale
