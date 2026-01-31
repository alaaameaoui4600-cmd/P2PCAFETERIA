import * as Location from 'expo-location';
import React, { useCallback, useEffect, useState } from 'react';
import { Linking, Platform, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

const PermissionsManager = ({ onPermissionsGranted }) => {
    const [status, setStatus] = useState('checking'); // checking, granted, denied
    const [errorMsg, setErrorMsg] = useState(null);

    const checkPermissions = useCallback(async () => {
        try {
            console.log('[PermissionsManager] Checking Location permissions...');

            // For Web/Internet P2P, we primarily need Foreground Location
            const { status: newStatus } = await Location.requestForegroundPermissionsAsync();

            if (newStatus === 'granted') {
                console.log('[PermissionsManager] Location Granted');
                setStatus('granted');
                if (onPermissionsGranted) {
                    onPermissionsGranted();
                }
            } else {
                console.log('[PermissionsManager] Location Denied');
                setStatus('denied');
                setErrorMsg('Location permission is required to find nearby students.');
            }
        } catch (err) {
            console.error('[PermissionsManager] Error:', err);
            setStatus('denied');
            setErrorMsg(err.message);
        }
    }, [onPermissionsGranted]);

    useEffect(() => {
        checkPermissions();
    }, [checkPermissions]);

    const openSettings = () => {
        if (Platform.OS === 'ios') {
            Linking.openURL('app-settings:');
        } else {
            Linking.openSettings();
        }
    };

    if (status === 'granted') return null;

    if (status === 'checking') {
        return (
            <View style={styles.container}>
                <Text style={styles.text}>Checking permissions...</Text>
            </View>
        );
    }

    return (
        <View style={styles.container}>
            <Text style={styles.emoji}>📍</Text>
            <Text style={styles.title}>Location Required</Text>
            <Text style={styles.text}>
                {errorMsg || 'We need your location to find other students in the cafeteria.'}
            </Text>
            <TouchableOpacity style={styles.button} onPress={checkPermissions}>
                <Text style={styles.buttonText}>Try Again</Text>
            </TouchableOpacity>
            <TouchableOpacity onPress={openSettings}>
                <Text style={styles.link}>Open Settings</Text>
            </TouchableOpacity>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        position: 'absolute',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        backgroundColor: '#fff',
        justifyContent: 'center',
        alignItems: 'center',
        zIndex: 9999,
        padding: 24,
    },
    emoji: {
        fontSize: 48,
        marginBottom: 16,
    },
    title: {
        fontSize: 20,
        fontWeight: 'bold',
        marginBottom: 8,
        color: '#333',
    },
    text: {
        textAlign: 'center',
        marginBottom: 24,
        color: '#666',
        fontSize: 16,
        lineHeight: 22,
    },
    button: {
        backgroundColor: '#007AFF',
        paddingHorizontal: 24,
        paddingVertical: 12,
        borderRadius: 8,
        marginBottom: 16,
    },
    buttonText: {
        color: '#fff',
        fontWeight: '600',
        fontSize: 16,
    },
    link: {
        color: '#007AFF',
        fontSize: 14,
    },
});

export default PermissionsManager;
