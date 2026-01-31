/**
 * chatStore.js - Zustand store for chat messages
 */

import { create } from 'zustand';

const useChatStore = create((set) => ({
    // Array of messages for current conversation
    messages: [],

    // Add a new message
    addMessage: (message) =>
        set((state) => ({
            messages: [...state.messages, message],
        })),

    // Clear all messages (when disconnected)
    clearMessages: () => set({ messages: [] }),

    // Set all messages (for restoring state)
    setMessages: (messages) => set({ messages }),
}));

export default useChatStore;
