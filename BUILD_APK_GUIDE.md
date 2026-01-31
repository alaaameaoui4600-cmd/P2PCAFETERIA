# How to Build APK for Testing on Multiple Devices

This guide explains how to build an APK of your P2P Cafeteria app to share with friends or install on multiple devices.

## Prerequisites
- Android phone connected via USB
- USB debugging enabled on your phone
- Your computer must have Android SDK

## Option 1: Development Build (Recommended for Testing)

This creates a **debug APK** that you can test on multiple devices.

### Step 1: Build the Development APK

```powershell
npx expo run:android --variant release
```

The APK will be created at:
```
android\app\build\outputs\apk\release\app-release.apk
```

### Step 2: Install on Other Devices

```powershell
# Via ADB (phone connected via USB)
adb install android\app\build\outputs\apk\release\app-release.apk

# Or just copy the APK file to your phone and install it manually
```

## Option 2: EAS Build (For Production-Ready APK)

### Step 1: Install EAS CLI
```powershell
npm install -g eas-cli
```

### Step 2: Login to Expo
```powershell
eas login
```

### Step 3: Configure EAS
```powershell
eas build:configure
```

### Step 4: Build APK
```powershell
# Build APK for Android
eas build --platform android --profile preview
```

This will upload your code to Expo's servers and build a production-ready APK. You'll get a download link when it's done.

## Testing on 2+ Devices

Once you have the APK:

1. **Install on Device A**
   - Open the app
   - Complete profile setup
   - Turn ON "Broadcasting" toggle
   
2. **Install on Device B** 
   - Open the app
   - Complete profile setup
   - You should see "Device A" appear in the nearby students list!
   
3. **Connect & Chat**
   - Tap "Connect" on Device B
   - Accept the connection request on Device A
   - Start chatting!

## Troubleshooting

### "App not installed" error
- Make sure you uninstall any previous version first
- Enable "Install from Unknown Sources" in Android settings

### No devices found
- Ensure both phones have Bluetooth ON
- Check that Location permissions are granted
- Make sure both phones are running the app (not Expo Go)
- Try restarting the app on both devices

### Build errors
- Run `npx expo prebuild --clean` 
- Delete `android` folder and rebuild

## Important Notes

⚠️ **Do NOT use Expo Go** for real testing - it doesn't have Bluetooth support.
✅ **Use the APK you built** - it includes the real BLE code.

Good luck! 🚀
