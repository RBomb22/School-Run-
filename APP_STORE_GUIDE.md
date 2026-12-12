# Publishing **School Run!** to the Apple App Store (iOS)

Your game has been packaged as a **100% offline-ready Capacitor iOS app** so it complies with Apple App Store Review Guidelines (including Guideline 2.5.2 — no runtime remote code loading — and App Privacy "Data Not Collected").

---

## What Was Changed for Apple App Store Readiness

1. **100% Offline Local Bundle**: Bundled `three.min.js` (`www/vendor/three.min.js`) locally and removed external CDN/Google Fonts requests so the game launches instantaneously even in Airplane Mode.
2. **Completed Missing Game Engine Loop**: Reconstructed the truncated end of `game.js` (`finishLevel`, house movement & puppy AI, street/snow/mountain physics, ramp jumps, puddles/ice, cars & snow ploughs, trees & trekkers, fireworks, and `requestAnimationFrame` loop).
3. **iOS Native Capacitor Bridge**: Configured `capacitor.config.json` and `package.json` with native iOS Haptics (Taptic Engine on pickups, ramps, crashes, wins), Status Bar hiding, Splash Screen, and auto-pause on app backgrounding (`appStateChange`).
4. **iPhone Safe Area & Touch Polish**: Added `env(safe-area-inset-*)` padding for Dynamic Island / notch / home indicator, disabled iOS Safari pinch-zoom/bounce/callout menus, and unlocked WebAudio on first touch.
5. **App Store Compliance UI**: Removed `"Version 5"` / `"v5"` tags from the UI, added an in-game **Settings & Privacy** screen (`⚙️`) with a Reset Progress option, and included a standalone `www/privacy.html` you can host for App Store Connect's required Privacy Policy URL.

---

## Step-by-Step Build & Submission (Requires a Mac with Xcode)

> **Note:** Apple requires **macOS + Xcode** to compile and sign `.ipa` binaries for the App Store. If you are on Windows, you can run these steps on a Mac, a cloud Mac (e.g. MacinCloud / AWS EC2 Mac), or a CI/CD service like **Codemagic** or **GitHub Actions (`macos-latest`)**.

### 1. Prerequisites
- An **Apple Developer Program** membership (\$99/year) at https://developer.apple.com
- **Node.js 18+** and **Xcode 15+** (with CocoaPods installed: `sudo gem install cocoapods`)

### 2. Generate the iOS Xcode Project
From the `school-run` folder on your Mac:

```bash
npm install
npx cap add ios
```

*(Optional)* Customize your unique Bundle Identifier in `capacitor.config.json` (change `"com.schoolrun.game"` to your own reverse-domain ID, e.g. `"com.yourname.schoolrun"`), then run:

```bash
npx cap sync ios
```

### 3. Generate iOS App Icons & Splash Screens
Export `www/icon.svg` to a **1024×1024 PNG** (`resources/icon-only.png`, no transparency — solid `#0284c7` background) and a **2732×2732 PNG** (`resources/splash.png`), then run:

```bash
npm run assets
```

### 4. Configure Signing & Archive in Xcode
```bash
npx cap open ios
```
In Xcode:
1. Select the **App** target → **Signing & Capabilities** → choose your Apple Developer **Team** and confirm your **Bundle Identifier**.
2. Under **General → Deployment Info**, verify **iPhone** (and **iPad** if desired) and set **Minimum Deployments** to **iOS 14.0+**.
3. Under **Info**, ensure `UIStatusBarHidden = YES` and `UIViewControllerBasedStatusBarAppearance = NO` if you want full-screen gameplay.
4. Test on a real iPhone or iOS Simulator (click **▶ Run**).
5. Select **Any iOS Device (arm64)** → **Product → Archive** → **Distribute App → App Store Connect**.

### 5. App Store Connect Metadata Checklist
- **App Name**: `School Run!`
- **Category**: Games → Racing / Action (or Family)
- **Age Rating**: `4+` (no violence, no ads, no data collection)
- **App Privacy**: Select **"No, we do not collect data from this app"**
- **Privacy Policy URL**: Host `www/privacy.html` (e.g. on GitHub Pages, Netlify, or your website) and paste the URL in App Store Connect.
- **Screenshots**: Capture 6.7" iPhone (1290×2796) and 6.5" iPhone (1284×2778) screenshots from the iOS Simulator (`Cmd+S`) showing the Main Menu, House phase, Street/Snow biking, and Mountain Track!
- **TestFlight**: Invite yourself via TestFlight first to test touch controls, sound, and haptics on a physical iPhone before clicking **Submit for Review**.
