# P2P Cafeteria Partner - Serverless Student Networking App

A **fully peer-to-peer** React Native app that connects students in the cafeteria using **Bluetooth Low Energy (BLE)**. No servers, no backend, no cloud—everything stays local on your device.

## 🎯 Features

- ✅ **Local Profile Setup**: Save your name, major, and current interest
- 📡 **Broadcasting Mode**: Make yourself visible to nearby students
- 🔍 **Discovery Mode**: Find students around you in real-time
- 💬 **P2P Chat**: Direct messaging via BLE (no internet needed)
- 🔒 **100% Private**: All data stays on your device
- 🌐 **Cross-Platform**: Works on both Android and iOS

## 🛠 Tech Stack

- **Framework**: React Native (Expo)
- **P2P Library**: `react-native-ble-plx` (Bluetooth Low Energy)
- **State Management**: Zustand
- **Local Storage**: react-native-mmkv
- **Navigation**: React Navigation (Stack)

## 📋 Requirements

### For Development
- Node.js 16+
- npm or yarn
- Expo CLI
- **Physical Android/iOS device** (BLE doesn't work on emulators)

### For Android
- Android 12+ (API 31+) recommended
- Bluetooth and Location permissions

### For iOS
- iOS 13+
- Bluetooth permissions


## 📚 Documentation

Detailed guides are available for every step:

- **[USER_GUIDE.md](USER_GUIDE.md)** - User tutorial & how-to
- **[BUILD_APK_GUIDE.md](BUILD_APK_GUIDE.md)** - How to build the APK
- **[ERROR_PREVENTION.md](ERROR_PREVENTION.md)** - Troubleshooting common errors
- **[iOS_SETUP_GUIDE.md](iOS_SETUP_GUIDE.md)** - iPhone setup instructions
- **[DEVELOPER_DOCS.md](DEVELOPER_DOCS.md)** - Full documentation index
- **[CHAT_PERSISTENCE.md](CHAT_PERSISTENCE.md)** - Chat storage options

## 🧪 Testing (Real Devices Only)

**⚠️ IMPORTANT:** This app **CANNOT** be tested in Expo Go because it uses native Bluetooth modules.

1. **Build the App**: Run `npx expo run:android`
2. **Install on 2+ Devices**: You need at least two phones to test P2P.
3. **Grant Permissions**: Allow Bluetooth & Location when prompted.
4. **Connect**: Turn on broadcasting on one phone, scan on the other.

## 📱 How to Use

### First Time Setup
1. Open the app
2. Grant Bluetooth and Location permissions
3. Enter your name, major, and current topic of interest
4. Tap "Continue"

### Finding Nearby Students
1. On the Discovery screen, the app automatically scans for nearby students
2. Toggle "Broadcasting" to make yourself visible to others
3. Your profile shows: **Name** - **Interest**

### Connecting & Chatting
1. Tap on any discovered student's card
2. Tap "Connect" to initiate a BLE connection
3. Once connected, you'll enter a P2P chat
4. Send messages directly via Bluetooth
5. Messages are sent in real-time with no internet required

### Disconnecting
- Tap "Disconnect" in the chat header
- Or move out of Bluetooth range (~10-30 meters)

## 🔧 Configuration

### Custom BLE Service UUID
The app uses a custom BLE service UUID: `00001234-0000-1000-8000-00805F9B34FB`

Characteristics:
- **Name**: `00001235-0000-1000-8000-00805F9B34FB`
- **Interest**: `00001236-0000-1000-8000-00805F9B34FB`
- **Messages**: `00001237-0000-1000-8000-00805F9B34FB`

### Permissions (Configured in app.json)

**Android**:
- `BLUETOOTH`
- `BLUETOOTH_ADMIN`
- `BLUETOOTH_SCAN`
- `BLUETOOTH_ADVERTISE`
- `BLUETOOTH_CONNECT`
- `ACCESS_FINE_LOCATION`

**iOS**:
- `NSBluetoothAlwaysUsageDescription`
- `NSBluetoothPeripheralUsageDescription`

## 🏗 Project Structure

```
P2PCAFETERIA/
├── src/
│   ├── screens/
│   │   ├── ProfileSetupScreen.js    # Initial profile creation
│   │   ├── DiscoveryScreen.js       # Main screen for scanning
│   │   └── ChatScreen.js            # P2P chat interface
│   ├── components/
│   │   └── PermissionsManager.js    # Handles BLE permissions
│   ├── utils/
│   │   ├── NearbyManager.js         # BLE P2P wrapper
│   │   └── storage.js               # MMKV local storage
│   ├── store/
│   │   ├── userStore.js             # User profile state
│   │   ├── devicesStore.js          # Nearby devices state
│   │   └── chatStore.js             # Chat messages state
│   └── navigation/
│       └── AppNavigator.js          # Stack navigation setup
├── app/
│   └── _layout.tsx                  # Root layout
├── app.json                         # Expo configuration
└── package.json
```

## ⚠️ Important Notes

### BLE Limitations
- **Range**: ~10-30 meters (depends on environment)
- **Emulators**: BLE doesn't work on emulators—use physical devices
- **Advertising**: Full BLE peripheral advertising requires native modules (we use scan-based discovery as workaround)
- **Battery**: BLE scanning can drain battery—stop discovery when not needed

### Platform Differences
- **Android**: Better support for BLE advertising/scanning
- **iOS**: More restrictive BLE policies, requires app to be in foreground

### Privacy & Security
- ✅ No data is sent to any server
- ✅ No internet connection required
- ✅ All communication is local via Bluetooth
- ⚠️ BLE is not encrypted by default—don't share sensitive information

## 🐛 Troubleshooting

### "Bluetooth is turned off"
- Enable Bluetooth in device settings

### "No devices found"
- Make sure the other person has "Broadcasting" enabled
- Check if Bluetooth is on for both devices
- Make sure devices are within 10-30 meters
- Grant location permissions (required for BLE scanning on Android)

### "Connection failed"
- Try disconnecting and reconnecting
- Restart Bluetooth on both devices
- Ensure both devices have the same version of the app

### Permissions not granted
- Go to device Settings > Apps > P2PCAFETERIA > Permissions
- Enable Bluetooth and Location permissions

## 🔮 Future Enhancements

- [ ] Group chat (multiple connections)
- [ ] File sharing via BLE
- [ ] Persistent chat history
- [ ] Nickname customization after setup
- [ ] User avatars
- [ ] Native BLE advertising implementation

## 📄 License

This is a demonstration project for educational purposes.

## 👨‍💻 Development

Built with ❤️ using React Native and BLE technology for serverless peer-to-peer networking.

---

**No servers. No cloud. Just students connecting directly. 🚀**
