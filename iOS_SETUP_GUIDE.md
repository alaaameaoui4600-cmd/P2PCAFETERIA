# 🍎 iOS Setup Guide (For Mac Users)

> **⚠️ IMPORTANT:** Building for iOS requires a **macOS computer** with Xcode installed. You cannot build iOS apps on Windows.

---

## Prerequisites

Before you start, you need:

### Hardware & Software
- ✅ **Mac computer** (MacBook, iMac, Mac Mini)
- ✅ **macOS 12+** (Monterey or newer)
- ✅ **Xcode 14+** installed from App Store
- ✅ **iPhone with iOS 13+** for testing

### Accounts
- ✅ **Apple ID** (free for development)
- ✅ **Apple Developer Account** ($99/year, optional for testing)

### Tools
```bash
# Install Xcode Command Line Tools
xcode-select --install

# Install CocoaPods (iOS dependency manager)
sudo gem install cocoapods
```

---

## Building for iOS

### Option 1: Local Build (Requires Mac)

#### Step 1: Install iOS Dependencies

```bash
cd ios
pod install
cd ..
```

#### Step 2: Build for iOS Device

```bash
# Connect your iPhone via USB
npx expo run:ios --device
```

This will:
1. Configure Xcode project
2. Install pods
3. Build the app
4. Install on your connected iPhone

#### Step 3: Trust Developer Certificate

On your iPhone:
1. Go to **Settings** → **General** → **VPN & Device Management**
2. Find your Apple ID
3. Tap **Trust**

---

### Option 2: Cloud Build (Works on Windows!)

If you DON'T have a Mac, use **EAS Build**:

#### Step 1: Install EAS CLI

```bash
npm install -g eas-cli
```

#### Step 2: Login to Expo

```bash
eas login
```

#### Step 3: Configure EAS

```bash
eas build:configure
```

#### Step 4: Build for iOS

```bash
# Development build (for testing)
eas build --platform ios --profile development

# Production build (for App Store)
eas build --platform ios --profile production
```

#### Step 5: Install on iPhone

Two options:

**A. Ad-Hoc Distribution (No App Store)**
1. Download IPA file from EAS
2. Install via Xcode or Apple Configurator

**B. TestFlight (Recommended)**
1. EAS uploads to TestFlight automatically
2. Install TestFlight app on iPhone
3. Accept beta invitation
4. Install from TestFlight

---

## iOS-Specific Considerations

### 1. Bluetooth Permissions

iOS requires different permission strings in `app.json`:

```json
"ios": {
  "infoPlist": {
    "NSBluetoothAlwaysUsageDescription": "This app uses Bluetooth to discover nearby students.",
    "NSBluetoothPeripheralUsageDescription": "This app uses Bluetooth to connect with peers."
  }
}
```

✅ **Already configured** in your app.json

### 2. Background Bluetooth (Optional)

To keep BLE working when app is in background:

In `app.json`:
```json
"ios": {
  "infoPlist": {
    "UIBackgroundModes": ["bluetooth-central", "bluetooth-peripheral"]
  }
}
```

### 3. Code Signing

For iOS, you need:
- **Development:** Automatic signing (free)
- **Distribution:** Paid Developer Account required

---

## Testing on iOS

### Two-Device Test (iPhone to iPhone)

1. **Install on iPhone A**
   ```bash
   npx expo run:ios --device
   ```

2. **Install on iPhone B**
   - Either use same command on another Mac
   - Or share IPA via EAS Build

3. **Test P2P**
   - Open app on both iPhones
   - Grant Bluetooth permissions
   - Turn on Broadcasting on iPhone A
   - iPhone B should see iPhone A in list
   - Connect and chat!

### Common iOS Issues

#### "Code signing error"
- Open Xcode
- Select project → Signing & Capabilities
- Choose your Apple ID team

#### "Untrusted Developer"
- Settings → General → Device Management
- Trust your certificate

#### "BLE not working"
- Ensure permissions granted
- Check if Bluetooth is ON
- iOS BLE peripheral mode has limitations

---

## Cross-Platform Testing (Android ↔ iOS)

**Good news:** BLE is cross-platform!

Test between Android and iPhone:
1. Android phone with Broadcasting ON
2. iPhone should discover Android device
3. And vice versa!

> **Note:** Connection stability may vary between platforms.

---

## Deployment to App Store (Optional)

If you want to publish to the App Store:

1. **Enroll in Apple Developer Program** ($99/year)
   - https://developer.apple.com/programs/

2. **Prepare App**
   - App icon (1024x1024)
   - Screenshots
   - App description
   - Privacy policy

3. **Build Production IPA**
   ```bash
   eas build --platform ios --profile production
   ```

4. **Submit via EAS**
   ```bash
   eas submit --platform ios
   ```

5. **Wait for Review** (1-3 days)

---

## Quick Reference

| Task | Command |
|------|---------|
| **Install pods** | `cd ios && pod install` |
| **Build for device** | `npx expo run:ios --device` |
| **Build with EAS** | `eas build -p ios --profile development` |
| **Submit to App Store** | `eas submit -p ios` |
| **Check build status** | `eas build:list` |

---

## Cost Summary

| Item | Cost |
|------|------|
| **Testing on your own iPhone** | Free |
| **Mac computer** | $500-$2000 (if you don't have one) |
| **Apple Developer Program** | $99/year (for App Store) |
| **EAS Build** | Free tier: 30 builds/month |

---

## Recommendation

For **Android primary testing**:
- ✅ Easier to build (works on Windows)
- ✅ No developer fees required
- ✅ Faster iteration

For **iOS support later**:
- Use EAS Build (no Mac needed)
- Test on iPhone via TestFlight
- Add to App Store if successful on Android

---

*Focus on Android first, add iOS support once proven!* 🚀
