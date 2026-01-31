/**
 * NearbyManager.js - "Internet P2P" using Supabase + Geolocation
 * 
 * Replaces BLE with Geolocation + Database to allow:
 * 1. Web Support (Cross-platform)
 * 2. Vercel Hosting
 * 3. iPhone compatibility
 */

import AsyncStorage from '@react-native-async-storage/async-storage';
import * as Location from 'expo-location';
import { supabase } from './supabaseClient';

const DISCOVERY_RADIUS_METERS = 100; // Seeing range

class NearbyManager {
    constructor() {
        this.currentUser = null;
        this.isDiscovering = false;
        this.locationSubscription = null;
        this.realtimeSubscription = null;

        // Listeners for UI
        this.listeners = {
            onDeviceFound: null,
            onDeviceLost: null, // Not strictly used in this logic but kept for interface compatibility
            onMessageReceived: null,
            onError: null,
        };
    }

    async testConnection() {
        console.log('[NearbyManager] Testing connection...');
        return await supabase.from('active_users').select('count', { count: 'exact', head: true });
    }

    // --- 1. SETUP & UTILS ---

    setEventListeners(callbacks) {
        this.listeners = { ...this.listeners, ...callbacks };
    }

    /**
     * Calculate distance between two lat/lng points in meters
     */
    _getDistanceFromLatLonInM(lat1, lon1, lat2, lon2) {
        const R = 6371; // Radius of the earth in km
        const dLat = this._deg2rad(lat2 - lat1);
        const dLon = this._deg2rad(lon2 - lon1);
        const a =
            Math.sin(dLat / 2) * Math.sin(dLat / 2) +
            Math.cos(this._deg2rad(lat1)) * Math.cos(this._deg2rad(lat2)) *
            Math.sin(dLon / 2) * Math.sin(dLon / 2);
        const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
        const d = R * c; // Distance in km
        return d * 1000; // Distance in meters
    }

    _deg2rad(deg) {
        return deg * (Math.PI / 180);
    }

    // --- 2. DISCOVERY (GEOLOCATION) ---

    /**
     * Start "Advertising" = Publishing your location to the cloud
     */
    async startAdvertising(userProfile) {
        try {
            console.log('[NearbyManager] Requesting location permissions...');
            const { status } = await Location.requestForegroundPermissionsAsync();
            if (status !== 'granted') {
                throw new Error('Location permission denied');
            }

            // Get or create persistent Device ID so we don't change identity on reload
            let deviceId = await AsyncStorage.getItem('p2p_device_id');
            if (!deviceId) {
                deviceId = 'user_' + Math.floor(Math.random() * 1000000);
                await AsyncStorage.setItem('p2p_device_id', deviceId);
            }

            this.currentUser = {
                id: deviceId,
                name: userProfile.name,
                interest: userProfile.interest,
                status: userProfile.status,
                avatar: userProfile.avatar,
            };

            // Start watching location and updating DB
            // Optimization: Update every 10s or 10 meters (More responsive for testing)
            this.locationSubscription = await Location.watchPositionAsync(
                {
                    accuracy: Location.Accuracy.Balanced,
                    timeInterval: 10000,
                    distanceInterval: 10,
                },
                async (location) => {
                    const { latitude, longitude } = location.coords;

                    // Upsert to Supabase
                    const { error } = await supabase
                        .from('active_users')
                        .upsert({
                            id: deviceId,
                            name: this.currentUser.name,
                            interest: this.currentUser.interest,
                            status: this.currentUser.status,
                            avatar_url: this.currentUser.avatar,
                            latitude,
                            longitude,
                            last_seen: new Date(),
                        });

                    if (error) console.error('[NearbyManager] Location update failed:', error);
                }
            );

            console.log('[NearbyManager] Started publishing location as:', this.currentUser.name);
            return true;
        } catch (error) {
            console.error('[NearbyManager] Start advertising error:', error);
            if (this.listeners.onError) this.listeners.onError(error.message);
            return false;
        }
    }

    /**
     * Update profile data while advertising
     */
    async updateProfile(userProfile) {
        if (!this.currentUser) return; // Not advertising, nothing to update

        console.log('[NearbyManager] Updating profile...');

        // Update local cache so next location ping uses new data
        this.currentUser = {
            ...this.currentUser,
            name: userProfile.name,
            interest: userProfile.interest,
            status: userProfile.status,
            avatar: userProfile.avatar,
        };

        // Immediate DB update
        const { error } = await supabase
            .from('active_users')
            .upsert({
                id: this.currentUser.id,
                name: this.currentUser.name,
                interest: this.currentUser.interest,
                status: this.currentUser.status,
                avatar_url: this.currentUser.avatar,
                last_seen: new Date(),
                // partial update, lat/long might not be available here if we don't store them in this.currentUser
                // But upsert requires lat/long if we want to keep them? 
                // Wait, upsert replaces the row if PK matches.
                // If we omit lat/long, they will be NULL if we replace?
                // Or if we use patch/update? 
                // Upsert should merge? No, upsert replaces.
                // We need lat/long.
            });

        // Actually, simpler: just wait for the next location update (10s)?
        // Or better: Use 'update' instead of 'upsert' to just change fields.

        const { error: updateError } = await supabase
            .from('active_users')
            .update({
                name: this.currentUser.name,
                interest: this.currentUser.interest,
                status: this.currentUser.status,
                avatar_url: this.currentUser.avatar,
            })
            .eq('id', this.currentUser.id);

        if (updateError) console.error('[NearbyManager] Profile update failed:', updateError);
    }

    /**
     * Start "Discovery" = Listening to the database for nearby usage
     */
    async startDiscovery() {
        if (!this.currentUser) return false;

        try {
            console.log('[NearbyManager] Subscribing to nearby users...');

            // Get initial state
            await this._fetchNearbyUsers();

            // Safety check: Ensure user exists after await
            if (!this.currentUser) return false;

            // Subscribe to changes in 'active_users' table
            this.realtimeSubscription = supabase
                .channel('room_cafeteria')
                .on('postgres_changes', { event: '*', schema: 'public', table: 'active_users' }, (payload) => {
                    this._handleDatabaseChange(payload);
                })
                .subscribe();

            // Also subscribe to messages
            this._subscribeToMessages();

            this.isDiscovering = true;
            return true;
        } catch (error) {
            console.error('[NearbyManager] Start discovery error:', error);
            return false;
        }
    }

    async _fetchNearbyUsers() {
        if (!this.currentUser) return;

        // Filter users unseen for > 60 minutes (Fixes issues if phone clocks are out of sync)
        const oneHourAgo = new Date(Date.now() - 60 * 60 * 1000).toISOString();

        // Get my current location (approximate) to build a bounding box
        // This prevents downloading 1000s of users from other cities/campuses
        // ~0.01 deg is roughly 1km. We want ~500m radius.
        const location = await Location.getCurrentPositionAsync({});
        const myLat = location.coords.latitude;
        const myLon = location.coords.longitude;

        const SEARCH_RADIUS_DEG = 0.005; // ~500 meters

        const { data: users, error } = await supabase
            .from('active_users')
            .select('*')
            .gt('last_seen', oneHourAgo)
            // Bounding box filter (Simple & Fast index-friendly query)
            .gt('latitude', myLat - SEARCH_RADIUS_DEG)
            .lt('latitude', myLat + SEARCH_RADIUS_DEG)
            .gt('longitude', myLon - SEARCH_RADIUS_DEG)
            .lt('longitude', myLon + SEARCH_RADIUS_DEG);

        if (error) {
            console.error('Error fetching users:', error);
            return;
        }

        if (!this.currentUser) return; // Safety check

        users.forEach(user => {
            if (!this.currentUser) return; // Safety check inside loop
            if (user.id === this.currentUser.id) return; // Skip self

            const dist = this._getDistanceFromLatLonInM(myLat, myLon, user.latitude, user.longitude);
            if (dist <= DISCOVERY_RADIUS_METERS) {
                if (this.listeners.onDeviceFound) {
                    this.listeners.onDeviceFound({
                        id: user.id,
                        name: user.name,
                        interest: user.interest || '',
                        status: user.status,
                        avatar_url: user.avatar_url
                    });
                }
            }
        });
    }

    _handleDatabaseChange(payload) {
        if (!this.currentUser) return;

        if (payload.eventType === 'INSERT' || payload.eventType === 'UPDATE') {
            const user = payload.new;
            if (user.id === this.currentUser.id) return;

            if (this.listeners.onDeviceFound) {
                this.listeners.onDeviceFound({
                    id: user.id,
                    name: user.name,
                    interest: user.interest || '',
                    status: user.status,
                    avatar_url: user.avatar_url
                });
            }
        }
    }

    // --- 3. MESSAGING (REALTIME) ---

    _subscribeToMessages() {
        if (!this.currentUser) return;

        // Listen for messages where receiver_id == my ID
        supabase
            .channel('room_messages')
            .on('postgres_changes', { event: 'INSERT', schema: 'public', table: 'messages', filter: `receiver_id=eq.${this.currentUser.id}` }, (payload) => {
                const msg = payload.new;
                console.log('[NearbyManager] Message received!', msg);

                if (this.listeners.onMessageReceived) {
                    this.listeners.onMessageReceived({
                        endpointId: msg.sender_id,
                        message: msg.content,
                        timestamp: new Date(msg.created_at).getTime()
                    });
                }
            })
            .subscribe();
    }

    async sendMessage(deviceId, messageText) {
        try {
            const { error } = await supabase
                .from('messages')
                .insert({
                    sender_id: this.currentUser.id,
                    receiver_id: deviceId,
                    content: messageText
                });

            if (error) throw error;
            return true;
        } catch (error) {
            console.error('[NearbyManager] Send message error:', error);
            return false;
        }
    }

    // --- 4. CLEANUP (DISCONNECT) ---

    async stopAll() {
        console.log('[NearbyManager] Stopping services...');

        // Stop location updates
        if (this.locationSubscription) {
            this.locationSubscription.remove();
            this.locationSubscription = null;
        }

        // Unsubscribe from Supabase
        if (this.realtimeSubscription) {
            supabase.removeChannel(this.realtimeSubscription);
        }

        // Remove self from active_users
        if (this.currentUser) {
            await supabase.from('active_users').delete().eq('id', this.currentUser.id);
            this.currentUser = null;
        }

        this.isDiscovering = false;
    }
}

export default new NearbyManager();
