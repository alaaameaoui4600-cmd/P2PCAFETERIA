# 🔍 Error Prevention Checklist

This document helps you avoid common errors when building and using the P2P Cafeteria app.

## ✅ Pre-Build Checklist

### Before Running `npx expo run:android`

- [ ] **Delete Previous Builds**
  ```powershell
  Remove-Item -Recurse -Force android
  ```

- [ ] **Clear Expo Cache**
  ```powershell
  npx expo start -c
  # Press Ctrl+C to stop it
  ```

- [ ] **Verify Permissions in app.json**
  - [ ] BLUETOOTH_SCAN
  - [ ] BLUETOOTH_CONNECT
  - [ ] BLUETOOTH_ADVERTISE
  - [ ] ACCESS_FINE_LOCATION

- [ ] **Verify Plugin Configuration**
  - [ ] `@config-plugins/react-native-ble-plx` in plugins array
  - [ ] Config includes `modes: ["central", "peripheral"]`

## 🚫 Common Errors & Solutions

### 1. "Cannot read property 'createClient' of null"

**Cause:** BLE native module not linked.

**Solution:**
```powershell
# Clean build
Remove-Item -Recurse -Force android
npx expo run:android
```

**Prevention:** Always use the custom build APK, NOT Expo Go.

---

### 2. "LinearGradient is not defined"

**Cause:** Missing expo-linear-gradient dependency.

**Solution:**
```powershell
npx expo install expo-linear-gradient
npm install  # Reinstall dependencies
npx expo run:android  # Rebuild
```

**Prevention:** Check package.json before building.

---

### 3. "Permissions denied" on Android 12+

**Cause:** Missing Bluetooth permissions for Android 12+.

**Solution:**
1. Uninstall the app
2. Verify app.json has:
   ```json
   "permissions": [
     "android.permission.BLUETOOTH_SCAN",
     "android.permission.BLUETOOTH_CONNECT",
     "android.permission.BLUETOOTH_ADVERTISE",
     "android.permission.ACCESS_FINE_LOCATION"
   ]
   ```
3. Rebuild and reinstall

**Prevention:** Always grant ALL permissions when prompted.

---

### 4. "No devices found" / Discovery Not Working

**Cause:** Multiple possible causes.

**Solutions:**

✅ **Check Bluetooth**
- Ensure Bluetooth is ON on both phones
- Try turning Bluetooth OFF and ON again

✅ **Check Broadcasting**
- Make sure at least one phone has Broadcasting ON

✅ **Check Distance**
- Get within 10 meters
- Remove obstacles (walls, metal)

✅ **Check Permissions**
- Location must be ON (required for BLE scanning on Android)
- All Bluetooth permissions granted

✅ **Restart App**
- Force close and reopen on both devices

**Prevention:** Follow the USER_GUIDE.md setup steps carefully.

---

### 5. "Connection Failed" / "Connection Timeout"

**Cause:** BLE connection handshake issue.

**Solutions:**

1. **Move Closer** - Get within 5-10 meters
2. **Retry** - BLE can be finicky, try again
3. **Restart Bluetooth** - On both devices
4. **Clear App Data** - Uninstall and reinstall

**Prevention:** Stay within good range (< 15 meters).

---

### 6. "Disconnected" Unexpectedly

**Cause:** Lost Bluetooth connection.

**Solutions:**

- **Move Closer** - You may have moved out of range
- **Check Interference** - WiFi routers, microwaves can interfere
- **Reconnect** - Just connect again

**Prevention:** 
- Stay within 10-15 meters
- Keep app in foreground

---

### 7. Build Errors (Gradle)

**Common Gradle Errors:**

#### "Task failed with an exception"
```powershell
# Solution
cd android
./gradlew clean  # On Windows: .\gradlew.bat clean
cd ..
npx expo run:android
```

#### "SDK location not found"
- Install Android Studio
- Set ANDROID_HOME environment variable

#### "compileSdkVersion is not specified"
- Make sure app.json is configured correctly
- Run `npx expo prebuild --clean`

---

## 🛡️ Best Practices to Prevent Errors

### Development

1. **Always Clean Build When Changing Dependencies**
   ```powershell
   Remove-Item -Recurse -Force android
   npx expo run:android
   ```

2. **Test on Real Devices**, NOT Emulators
   - BLE doesn't work properly on emulators

3. **Use USB Debugging** for faster iteration
   - Connect phone via USB
   - Enable USB Debugging in Developer Options

### Deployment

1. **Build Release APK** before sharing
   ```powershell
   npx expo run:android --variant release
   ```

2. **Test on Multiple Android Versions**
   - Android 12+ (primary target)
   - Android 8-11 (compatibility)

3. **Share APK File**, NOT Expo Go link
   - Location: `android\app\build\outputs\apk\release\app-release.apk`

### Usage

1. **Grant ALL Permissions** when prompted
2. **Keep Location Services ON** (required for BLE)
3. **Keep Bluetooth ON**
4. **Stay within 15 meters** for stable connection
5. **Keep app in foreground** while chatting

---

## 🔧 Debugging Tools

### Check Bluetooth State
```javascript
// In NearbyManager.js, the state subscription logs:
console.log('[NearbyManager] BLE State:', state);
```

**Expected states:**
- `PoweredOn` - Bluetooth is ready ✅
- `PoweredOff` - Bluetooth is off ❌
- `Unauthorized` - Missing permissions ❌

### Check Logs
```powershell
# View Android logs
npx react-native log-android
```

Look for:
- `[NearbyManager]` - BLE operations
- `[PermissionsManager]` - Permission checks
- `[Storage]` - Data persistence

---

## 📋 Quick Troubleshooting Flow

```
Error Occurs
    │
    ├──> Is it a build error?
    │    └──> Clean build: Remove-Item android -Recurse -Force
    │         Then: npx expo run:android
    │
    ├──> Is it "createClient of null"?
    │    └──> NOT using Expo Go, ARE using custom APK?
    │
    ├──> Is it "No devices found"?
    │    └──> Bluetooth ON? Broadcasting ON? Within range?
    │
    ├──> Is it "Connection failed"?
    │    └──> Move closer, retry connection
    │
    └──> Other errors?
         └──> Check terminal logs, restart app
```

---

## 📞 Still Having Issues?

1. **Check Terminal Output** - Look for error messages
2. **Check Phone Settings** - Bluetooth, Location, Permissions
3. **Try Different Phones** - Some devices have better BLE support
4. **Restart Everything** - Phone, app, Bluetooth

---

## ✅ Final Pre-Launch Checklist

Before sharing your app with others:

- [ ] expo-linear-gradient installed
- [ ] app.json has all permissions
- [ ] app.json has @config-plugins/react-native-ble-plx plugin
- [ ] Built release APK (not debug)
- [ ] Tested on 2+ real devices
- [ ] All permissions granted during testing
- [ ] Broadcasting and Discovery work
- [ ] Chat messages send/receive correctly
- [ ] Disconnection handling works
- [ ] App icon updated
- [ ] USER_GUIDE.md shared with users

---

*This checklist helps ensure a smooth experience for all users!* 🚀
