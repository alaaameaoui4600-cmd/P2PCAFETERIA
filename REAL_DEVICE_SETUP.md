# 📱 How to Switch to Real P2P Mode

Currently, you are in **Mock Mode** (simulated). To test real P2P interaction, you need:
1. Two physical Android devices
2. A custom development build of the app

## Step 1: Switch to Real Code
1. Delete `src/utils/NearbyManager.js`
2. Rename `src/utils/NearbyManager.real.js` to `src/utils/NearbyManager.js`

## Step 2: Install Development Client
Run this in your terminal:
```bash
npx expo install expo-dev-client
```

## Step 3: Build for Android
Connect your Android phone via USB and run:
```bash
npx expo run:android
```
*Note: This requires Android Studio & Java to be installed on your computer.*

## Step 4: Test with 2 Devices
1. Install the app on **Phone A** and **Phone B**.
2. **Phone A**:
   - Go to Discovery Screen
   - Turn **ON** "Broadcasting"
3. **Phone B**:
   - Go to Discovery Screen
   - You should see "Phone A" appear in the list!
4. **Interact**:
   - Tap to connect
   - Chat with each other!

## Troubleshooting Real Mode
- **No devices found?** Check if Location is on and permissions are granted.
- **Connection failed?** Restart the app on both phones.
- **BLE Errors?** Ensure your gradle build succeeded.
