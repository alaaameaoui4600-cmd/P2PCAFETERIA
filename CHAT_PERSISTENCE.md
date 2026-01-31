# 💬 Chat Message Behavior & Persistence

## Current Implementation

### How Chat Works Now

**Messages are stored in-memory only** using Zustand state management.

```
Connection Flow:
┌─────────────────────────────────────────────┐
│ 1. Connect to someone                       │
│ 2. Chat messages saved to memory           │
│ 3. See all messages while connected        │
│ 4. Disconnect → ALL MESSAGES CLEARED       │
│ 5. Close app → MEMORY ERASED              │
└─────────────────────────────────────────────┘
```

### What Gets Saved vs. What Doesn't

| Data Type | Saved Permanently? | Where? |
|-----------|-------------------|--------|
| **Your Profile** (name, interest) | ✅ YES | AsyncStorage (persisted) |
| **Chat Messages** | ❌ NO | In-memory only (cleared on disconnect) |
| **Connections** | ❌ NO | Lost when app closes |
| **Nearby Devices List** | ❌ NO | Refreshed on each scan |

## Why Messages Aren't Saved

### Design Philosophy: Privacy-First

1. **No Digital Footprint**
   - Conversations are ephemeral, like in-person chats
   - No chat history means no data to leak

2. **Temporary Connections**
   - You connect, chat, disconnect
   - Clean slate for each conversation

3. **No Cloud Storage**
   - Everything stays on your device
   - No servers = no data breaches

4. **Simplicity**
   - No chat history UI needed
   - No "delete messages" feature needed
   - Less storage used

## If You Want to Save Messages

### Option 1: Simple Local Storage (Recommended)

**Pros:**
- ✅ Messages saved on your device only
- ✅ Still privacy-focused (no cloud)
- ✅ Can review past conversations

**Cons:**
- ❌ Messages not synced between devices
- ❌ Lost if you uninstall app

**Implementation:**
- Save to AsyncStorage when receiving/sending
- Load when reconnecting to same person
- Add "Clear History" button

### Option 2: Full Chat History UI

**Pros:**
- ✅ View all past conversations
- ✅ Search through history
- ✅ Timestamp each message

**Cons:**
- ❌ More complex UI
- ❌ Uses more storage
- ❌ Privacy concerns (data remains on device)

**Implementation:**
- Create ChatHistory screen
- Store messages per contact ID
- Add conversation list

## Current Chat Lifecycle

```javascript
// When you connect:
clearMessages();  // Previous chat erased
setConnectedDevice(device);
// Navigate to Chat screen

// While chatting:
- Send message → Saved to chatStore (memory)
- Receive message → Saved to chatStore (memory)

// When you disconnect:
clearMessages();  // All messages erased
setConnectedDevice(null);
// Back to Discovery screen
```

## Recommendations

### For Casual Use
**Keep current behavior** (messages not saved)
- Good for quick cafeteria meetups
- Privacy-first approach
- No clutter

### For Study Groups
**Add local storage** (messages saved)
- Useful for reviewing project discussions
- Reference past conversations
- Build chat history over time

## How to Enable Message Persistence (If Needed)

If you want me to add this feature, I can:

1. **Modify chatStore.js**
   - Add AsyncStorage integration
   - Save messages on send/receive
   - Load messages on connection

2. **Update ChatScreen.js**
   - Load previous messages for this contact
   - Add "Clear History" button
   - Show date/time stamps

3. **Create ChatHistory screen**
   - List all past contacts
   - View conversation threads
   - Delete individual chats

**Just let me know if you want this!**

## Privacy Note

Even if messages are saved locally:
- ✅ Still **NO cloud upload**
- ✅ Still **NOT synced** to other devices
- ✅ Messages **deleted** if user clears app data
- ✅ **Only stored** on your phone

---

*Current design prioritizes privacy and simplicity. Message persistence can be added if needed.*
