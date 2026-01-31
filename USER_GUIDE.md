# 📱 Cafeteria Nearby - User Guide

Welcome to **Cafeteria Nearby**! This app helps you discover and chat with students around you using **Bluetooth** - no internet, no servers, completely peer-to-peer.

---

## 🎯 What Does This App Do?

- **Discover** students nearby (within 10-30 meters)
- **See** their name and topic of interest
- **Connect** directly to chat one-on-one
- **100% Local** - all data stays on your device

---

## 🚀 Getting Started

### Step 1: First Time Setup

When you open the app for the first time:

1. **Grant Permissions**
   - Tap "Grant Permissions"
   - Allow **Bluetooth**, **Location**, and **Nearby Devices**
   - *(Location is required by Android for Bluetooth scanning)*

2. **Create Your Profile**
   - Enter your **name** (e.g., "Sarah")
   - Enter your **major/department** (e.g., "Computer Science")
   - Enter your **interest/topic** (e.g., "Machine Learning")
   - Tap "Save Profile"

---

## 📡 How to Use the App

### Broadcasting (Making Yourself Visible)

**On the Discovery Screen:**

1. Look for the **Broadcasting** card (white card with 📡 icon)
2. Toggle the **switch ON** (turns green)
3. Now others can see you!

> **Tip:** Turn this ON when you want to be discovered by nearby students.

### Finding Nearby Students

**Automatic Scanning:**
- The app automatically scans for nearby students
- You'll see a list called **"Nearby Students (X)"**
- Each student card shows:
  - 👤 Their name
  - 💡 Their interest/topic

> **Note:** Make sure Bluetooth is turned ON on your phone.

---

## 💬 How to Connect & Chat

### Starting a Connection

1. **Find a student** in the "Nearby Students" list
2. **Tap on their card**
3. A dialog appears: "Connect to [Name]?"
4. Tap **"Connect"**

### Accepting a Connection

If someone wants to connect to you:

1. You'll see a popup: **"[Name] wants to connect with you"**
2. Tap **"Accept"** to allow the connection
3. Or tap **"Reject"** to decline

### Chatting

Once connected:

1. You're automatically taken to the **Chat Screen**
2. **Type your message** in the text box at the bottom
3. Tap the **Send button (→)**
4. Your messages appear on the right (blue)
5. Their messages appear on the left (gray)

---

## 📖 Step-by-Step Tutorial: 2 People Connecting

### **Person A (Alice)**

1. Opens app → Completes profile
2. Goes to Discovery Screen
3. Turns **Broadcasting ON** (toggle switch)
4. Waits...

### **Person B (Bob)**

1. Opens app → Completes profile
2. Goes to Discovery Screen
3. Sees **"Alice"** appear in "Nearby Students" list
4. Taps on **Alice's card**
5. Taps **"Connect"**

### **Person A (Alice) - Receives Request**

1. Sees popup: **"Bob wants to connect"**
2. Taps **"Accept"**

### **Both Are Now Connected!**

- Both automatically enter the **Chat Screen**
- They can now send messages to each other!

---

## 🔄 How the App Works (Behind the Scenes)

```
┌─────────────┐                    ┌─────────────┐
│   Phone A   │                    │   Phone B   │
│  (Alice)    │                    │   (Bob)     │
└──────┬──────┘                    └──────┬──────┘
       │                                  │
       │  1. Broadcasting ON              │
       │  📡 "I'm Alice!"                 │
       │                                  │
       │                     2. Scanning  │
       │  ◄─────────────────────────────  │
       │                     🔍 Finds     │
       │                        "Alice"   │
       │                                  │
       │  3. Connection Request           │
       │  ◄─────────────────────────────  │
       │     "Bob wants to connect"       │
       │                                  │
       │  4. Accept                       │
       │  ──────────────────────────────► │
       │     "Connection Accepted"        │
       │                                  │
       │  5. Chat Messages                │
       │  ◄─────────────────────────────► │
       │     💬 P2P Messages              │
       │                                  │
└──────┴──────────────────────────────────┴──────┘
```

---

## ❓ Common Questions

### Q: Why can't I see anyone nearby?
**A:** Make sure:
- ✅ Bluetooth is ON on both phones
- ✅ The other person has **Broadcasting ON**
- ✅ You're within 10-30 meters
- ✅ Both people are using the **APK build** (NOT Expo Go)

### Q: What is "Broadcasting"?
**A:** When you turn Broadcasting ON, your phone advertises your profile via Bluetooth so others can discover you.

### Q: Can I chat with multiple people?
**A:** Currently, the app supports **one connection at a time**. Disconnect from one person before connecting to another.

### Q: Does this use the internet?
**A:** **No!** Everything is 100% local using Bluetooth. No servers, no cloud storage.

### Q: How far does it work?
**A:** Typically 10-30 meters (30-100 feet), depending on obstacles like walls.

### Q: Is my data safe?
**A:** Yes! All messages stay on your device. Nothing is uploaded to any server.

---

## ⚠️ Troubleshooting

### "No students found nearby"
1. Ask the other person to turn **Broadcasting ON**
2. Make sure both phones have **Bluetooth enabled**
3. Get physically closer (within 10 meters)
4. Try restarting the app on both phones

### "Connection failed"
1. Make sure **both** people have granted all permissions
2. Restart Bluetooth on both phones
3. Restart the app

### "Disconnected"
- This happens if:
  - You move too far apart
  - One person closes the app
  - Bluetooth interference
- Just reconnect again!

---

## 🎓 Best Practices

**For Best Results:**

1. **Both turn Broadcasting ON** for mutual discovery
2. **Stay within 10-15 meters** for strong connection
3. **Keep the app open** while chatting
4. **Grant all permissions** when asked

**When to Use:**

- 📚 Study groups in the cafeteria
- 🏫 Finding classmates in the library  
- 🎉 Networking at campus events
- 🤝 Meeting new people with similar interests

---

## ⚡ Quick Reference

| Action | How To |
|--------|--------|
| **Make yourself visible** | Toggle Broadcasting ON |
| **Find nearby students** | Wait, they appear automatically |
| **Connect to someone** | Tap their card → Tap "Connect" |
| **Accept a connection** | Tap "Accept" in the popup |
| **Send a message** | Type → Tap Send (→) |
| **Disconnect** | Close chat or wait for timeout |

---

## 📱 Technical Requirements

- ✅ Android 8.0 or higher (Android 12+ recommended)
- ✅ Bluetooth 4.0+ (BLE)
- ✅ Location Services enabled
- ✅ **Must use the APK build** (not Expo Go)

---

## 🎉 You're Ready!

Now you know how to:
- ✅ Set up your profile
- ✅ Make yourself visible (Broadcasting)
- ✅ Find nearby students
- ✅ Connect and chat

**Go ahead and try it with a friend!** 🚀

---

*Made with ❤️ for local student networking*
