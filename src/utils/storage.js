/**
 * storage.js - Local storage utilities using AsyncStorage (Native only)
 * For web, see storage.web.js which uses localStorage
 */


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
        await AsyncStorage.setItem(KEYS.USER_PROFILE, JSON.stringify(profile));
        await AsyncStorage.setItem(KEYS.HAS_COMPLETED_SETUP, 'true');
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
        const profileStr = await AsyncStorage.getItem(KEYS.USER_PROFILE);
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
        const value = await AsyncStorage.getItem(KEYS.HAS_COMPLETED_SETUP);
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
        await AsyncStorage.clear();
        console.log('[Storage] All data cleared');
        return true;
    } catch (error) {
        console.error('[Storage] Error clearing data:', error);
        return false;
    }
};
