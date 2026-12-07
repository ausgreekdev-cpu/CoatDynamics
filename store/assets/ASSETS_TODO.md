# Store Assets — TODO

Replace `store/assets/icons/icon.svg` with the final designer-approved icon, then export:

## App icons
- **Android adaptive icon:** `ic_launcher_background.xml` + `ic_launcher_foreground.xml` (432×432 foreground, 108×108 safe zone)
- **Android legacy:** `mipmap-mdpi/hdpi/xhdpi/xxhdpi/xxxhdpi` (48×48 to 192×192)
- **iOS:** 1024×1024 (App Store), plus smaller sizes for Spotlight/Settings/Notifications
- **Windows/MSIX:** 32×32, 128×128, 256×256 PNG + ICO/ICNS

## Splash screens
- Android: `splash` drawable (2732×2732 recommended, center-crop)
- iOS: launch storyboard / storyboard-based launch screen

## Screenshots (store listings)
- Phone: 1284×2778 px (iPhone 6.5") — at least 3
  1. Dashboard / home
  2. Quote Kanban board
  3. Gantt chart scheduling
- Tablet (iPad): 2048×2732 px — optional but recommended
- Android Play Store phone screenshots: 320×320 to 3840×3840

## Store listing drafts (already written)
- `store/play-store/listing.md`
- `store/app-store/listing.md`
- `store/microsoft-store/listing.md`

## Legal (already written)
- `legal/privacy.md` — publish at `https://coatdynamics.example.com/privacy`
- `legal/terms.md` — publish at `https://coatdynamics.example.com/terms`
