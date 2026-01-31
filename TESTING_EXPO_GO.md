# 🧪 Testing in Expo Go (Mock Mode)

**Important**: The app is currently running in **MOCK MODE** because Expo Go doesn't support BLE (Bluetooth Low Energy).

## What Works in Mock Mode

✅ **UI Testing**: All screens and navigation work perfectly
✅ **Fake Devices**: You'll see 3 simulated nearby students:
   - Sarah Chen (Machine Learning & AI)
   - Alex Johnson (Web Development)  
   - Maya Patel (Data Science)
✅ **Simulated Chat**: Messages echo back with random responses
✅ **All Features**: Broadcasting, discovery, connections all work (simulated)

## To Test Real BLE on Physical Devices

You need a **custom development build** with `expo-dev-client`:

### Step 1: Install expo-dev-client
```bash
npx expo install expo-dev-client
```

### Step 2: Generate native code
```bash
npx expo prebuild
```

### Step 3: Build and run

**For Android:**
```bash
npx expo run:android
```

**For iOS:**
```bash
npx expo run:ios
```

This creates a custom build with native BLE support.

### Step 4: Replace mock with real BLE

Once you have a dev build, replace `src/utils/NearbyManager.js` with the real BLE implementation (saved as `NearbyManager.real.js` if you want to keep both).

## Current Mock Behavior

- **Discovery**: Shows 3 fake students after 0.5-2.5 seconds
- **Connection**: Instantly connects to any device
- **Messages**: Echoes back with random friendly responses
- **Disconnection**: Works as expected

## Notes

- Mock mode is **ONLY for UI/UX testing** in Expo Go
- Real P2P communication requires physical devices with dev build
- All data storage (AsyncStorage) works normally
- Permissions flow works in mock mode

---

**Ready to test?** Just reload the app in Expo Go - you'll see the mock devices appear when you start discovery! 🚀
