/**
 * devicesStore.js - Zustand store for nearby devices state
 */

import { create } from 'zustand';

const useDevicesStore = create((set) => ({
    // List of discovered nearby devices
    nearbyDevices: [],

    // Currently connected device (only one at a time for simplicity)
    connectedDevice: null,

    // Connection request info
    connectionRequest: null,

    // Add a discovered device
    addDevice: (device) =>
        set((state) => {
            // Check if device already exists
            const exists = state.nearbyDevices.find((d) => d.id === device.id);
            if (exists) {
                return state; // Don't add duplicates
            }
            return {
                nearbyDevices: [...state.nearbyDevices, device],
            };
        }),

    // Remove a device (when it goes out of range)
    removeDevice: (deviceId) =>
        set((state) => ({
            nearbyDevices: state.nearbyDevices.filter((d) => d.id !== deviceId),
        })),

    // Clear all discovered devices
    clearDevices: () => set({ nearbyDevices: [] }),

    // Set connected device
    setConnectedDevice: (device) => set({ connectedDevice: device }),

    // Clear connected device
    clearConnectedDevice: () => set({ connectedDevice: null }),

    // Set incoming connection request
    setConnectionRequest: (request) => set({ connectionRequest: request }),

    // Clear connection request
    clearConnectionRequest: () => set({ connectionRequest: null }),
}));

export default useDevicesStore;
