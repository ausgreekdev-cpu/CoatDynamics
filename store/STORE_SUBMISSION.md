# Store Submission Prep — Checklist

## Pre-submission (all stores)

### 1. Versioning
- Update version in `package.json` (root), `apps/web/package.json`, `apps/mobile/package.json`, `apps/desktop/tauri.conf.json`.
- Keep versions in sync: `1.0.0`, `1.0.1`, etc.
- Tag releases: `git tag v1.0.0 && git push --tags` (triggers store build workflows).

### 2. Environment secrets (GitHub repo Settings → Secrets and variables → Actions)
| Secret | Used by | Description |
|--------|---------|-------------|
| `VITE_SUPABASE_URL` | web build | Supabase project URL |
| `VITE_SUPABASE_ANON_KEY` | web build | Supabase anon key |
| `ANDROID_KEYSTORE_PASSWORD` | Android AAB | Keystore password |
| `ANDROID_KEY_ALIAS` | Android AAB | Key alias |
| `ANDROID_KEY_PASSWORD` | Android AAB | Key password |
| `GOOGLE_PLAY_SERVICE_ACCOUNT_JSON` | Play Store | Service account JSON for publisher API |
| `APPLE_TEAM_ID` | iOS archive | Apple Developer Team ID |
| `APP_ISSUER_ID` / `APP_PRIVATE_KEY` | iOS upload | App Store Connect API key |
| `TAURI_SIGNING_PRIVATE_KEY` | MSIX signing | Tauri private key (base64) |
| `TAURI_SIGNING_PRIVATE_KEY_PASSWORD` | MSIX signing | Private key password |

### 3. Signing keys
- **Android:** Generate a release keystore (`keytool -genkeypair ...`). Keep the `.jks` / `.pkcs12` file secure — never commit it.
- **iOS:** Apple Developer account with signing certificates and provisioning profiles configured in Xcode (manual step on macOS).
- **Microsoft/MSIX:** Tauri signing key or purchase a code-signing certificate (DigiCert/Sectigo) for MSIX.

### 4. Store assets
| Asset | Size | Used by |
|-------|------|---------|
| App icon | 1024×1024 PNG | All stores |
| Adaptive icon (Android) | 432×432 (foreground) + background layer | Google Play |
| iOS splash | 2732×2732 | App Store |
| Screenshots (phone) | 1284×2778 | App Store / Play |
| Screenshots (tablet) | 2048×2732 | App Store iPad |
| Feature graphic (Play) | 1024×500 | Google Play |
| Privacy policy URL | — | All stores (required) |
| Terms of service URL | — | All stores |

Store listing drafts: `store/play-store/listing.md`, `store/app-store/listing.md`, `store/microsoft-store/listing.md`
Legal pages: `legal/privacy.md`, `legal/terms.md`
App icon source: `store/assets/icons/icon.svg` (convert to PNG sizes needed per store)

### 5. Capacitor (mobile)
- `npx cap add android` / `npx cap add ios` (run once locally)
- `pnpm build:mobile` builds web + syncs native projects
- Open `apps/mobile/android` in Android Studio to build/sign AAB.
- Open `apps/mobile/ios/App.xcworkspace` in Xcode to configure signing and archive IPA.

### 6. Tauri (desktop / Microsoft Store)
- Install Rust + C toolchain (not available in this Linux environment).
- `pnpm build:desktop` builds web + Tauri MSIX/MSI.
- Code-sign the MSIX with a trusted certificate for Microsoft Store acceptance.

### 7. Submit
- **Google Play:** Upload AAB via Play Console → Internal Testing → Closed Testing → Production.
- **Apple App Store:** Upload IPA via Xcode/App Transporter → App Store Connect → TestFlight → Production.
- **Microsoft Store:** Upload MSIX via Partner Center.

## Release process
1. Bump version everywhere.
2. `git commit -m "chore: release v1.0.1"`
3. `git tag v1.0.1 && git push --tags`
4. CI builds AAB / IPA / MSIX and uploads artifacts.
5. Manually promote artifacts to production tracks in each store console.
