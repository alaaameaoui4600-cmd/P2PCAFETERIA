/**
 * storage.web.js - Web-specific storage using localStorage
 */

// Web localStorage wrapper to match AsyncStorage API
const storage = {
    async setItem(key, value) {
        if (typeof window !== 'undefined') {
            localStorage.setItem(key, value);
        }
    },
    async getItem(key) {
        if (typeof window !== 'undefined') {
            return localStorage.getItem(key);
        }
        return null;
    },
    async removeItem(key) {
        if (typeof window !== 'undefined') {
            localStorage.removeItem(key);
        }
    },
    async clear() {
        if (typeof window !== 'undefined') {
            localStorage.clear();
        }
    }
};

// Storage keys
const KEYS = {
    USER_PROFILE: 'user_profile',
    HAS_COMPLETED_SETUP: 'has_completed_setup',
};

/**
 * Save user profile to local storage
 * @param {Object} profile - { name, major, interest }
 */
export const saveUserProfile = async (profile) => {
    try {
        await storage.setItem(KEYS.USER_PROFILE, JSON.stringify(profile));
        await storage.setItem(KEYS.HAS_COMPLETED_SETUP, 'true');
        console.log('[Storage] User profile saved:', profile);
        return true;
    } catch (error) {
        console.error('[Storage] Error saving profile:', error);
        return false;
    }
};

/**
 * Load user profile from local storage
 * @returns {Object|null} - User profile or null if not found
 */
export const loadUserProfile = async () => {
    try {
        const profileStr = await storage.getItem(KEYS.USER_PROFILE);
        if (profileStr) {
            const profile = JSON.parse(profileStr);
            console.log('[Storage] User profile loaded:', profile);
            return profile;
        }
        return null;
    } catch (error) {
        console.error('[Storage] Error loading profile:', error);
        return null;
    }
};

/**
 * Check if user has completed profile setup
 * @returns {boolean}
 */
export const hasCompletedSetup = async () => {
    try {
        const value = await storage.getItem(KEYS.HAS_COMPLETED_SETUP);
        return value === 'true';
    } catch (error) {
        console.error('[Storage] Error checking setup:', error);
        return false;
    }
};

/**
 * Clear all stored data (for testing/logout)
 */
export const clearAllData = async () => {
    try {
        await storage.clear();
        console.log('[Storage] All data cleared');
        return true;
    } catch (error) {
        console.error('[Storage] Error clearing data:', error);
        return false;
    }
};
