/**
 * userStore.js - Zustand store for user profile state
 */

import { create } from 'zustand';
import { loadUserProfile, saveUserProfile } from '../utils/storage';

const useUserStore = create((set) => ({
    // User profile data
    name: '',
    major: '',
    interest: '',
    status: 'Available', // Default status
    avatar: null, // Base64 or URI
    isAdvertising: false,

    // Initialize from local storage
    initializeProfile: async () => {
        const profile = await loadUserProfile();
        if (profile) {
            set({
                name: profile.name || '',
                major: profile.major || '',
                interest: profile.interest || '',
                status: profile.status || 'Available',
                avatar: profile.avatar || null,
            });
        }
    },

    // Update user profile
    setProfile: async (profile) => {
        set({
            name: profile.name,
            major: profile.major,
            interest: profile.interest,
            status: profile.status,
            avatar: profile.avatar,
        });
        // Persist to storage
        await saveUserProfile(profile);
    },

    // Update advertising status
    setAdvertising: (isAdvertising) => set({ isAdvertising }),

    // Update interest only
    updateInterest: async (interest) =>
        set((state) => {
            const updatedProfile = {
                name: state.name,
                major: state.major,
                interest
            };
            saveUserProfile(updatedProfile);
            return { interest };
        }),
}));

export default useUserStore;
