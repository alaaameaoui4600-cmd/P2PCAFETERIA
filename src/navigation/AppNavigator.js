/**
 * AppNavigator.js - Stack-based navigation (no bottom tabs)
 * 
 * Navigation flow:
 * 1. ProfileSetup (first time only)
 * 2. Discovery (main screen)
 * 3. Chat (when connected)
 */

import { createStackNavigator } from '@react-navigation/stack';
import React, { useEffect, useState } from 'react';
import { ActivityIndicator, StatusBar, Text, View } from 'react-native';
import PermissionsManager from '../components/PermissionsManager';
import ChatScreen from '../screens/ChatScreen';
import DiscoveryScreen from '../screens/DiscoveryScreen';
import ProfileSetupScreen from '../screens/ProfileSetupScreen';
import useUserStore from '../store/userStore';
import { hasCompletedSetup } from '../utils/storage';

const Stack = createStackNavigator();

const AppNavigator = () => {
    const [permissionsGranted, setPermissionsGranted] = useState(false);
    const [initialRoute, setInitialRoute] = useState('ProfileSetup');
    const [isReady, setIsReady] = useState(false);
    const initializeProfile = useUserStore((state) => state.initializeProfile);

    useEffect(() => {
        const initialize = async () => {
            // Initialize user profile from storage
            await initializeProfile();

            // Check if user has completed setup
            const setupComplete = await hasCompletedSetup();
            setInitialRoute(setupComplete ? 'Discovery' : 'ProfileSetup');
            setIsReady(true);
        };

        initialize();
    }, [initializeProfile]);

    if (!permissionsGranted) {
        return (
            <PermissionsManager onPermissionsGranted={() => setPermissionsGranted(true)}>
                {null}
            </PermissionsManager>
        );
    }

    if (!isReady) {
        return (
            <React.Fragment>
                <StatusBar barStyle="dark-content" backgroundColor="#ffffff" />
                <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: '#F2F4F7' }}>
                    <ActivityIndicator size="large" color="#007AFF" />
                    <Text style={{ marginTop: 20, color: '#667085', fontSize: 16, fontWeight: '500' }}>
                        Starting Cafeteria...
                    </Text>
                </View>
            </React.Fragment>
        );
    }

    return (
        <Stack.Navigator
            initialRouteName={initialRoute}
            screenOptions={{
                headerShown: false,
            }}
        >
            <Stack.Screen name="ProfileSetup" component={ProfileSetupScreen} />
            <Stack.Screen name="Discovery" component={DiscoveryScreen} />
            <Stack.Screen name="Chat" component={ChatScreen} />
        </Stack.Navigator>
    );
};

export default AppNavigator;
