/**
 * DiscoveryScreen.js - Main screen for discovering nearby students
 * 
 * Professional UI with Avatar support and Status badges
 */

import { Ionicons } from '@expo/vector-icons';
import { useCallback, useEffect, useState } from 'react';
import {
    ActivityIndicator,

    FlatList,
    Image,
    StatusBar,
    StyleSheet,
    Switch,
    Text,
    TouchableOpacity,
    View
} from 'react-native';
import useChatStore from '../store/chatStore';
import useDevicesStore from '../store/devicesStore';
import useUserStore from '../store/userStore';
import NearbyManager from '../utils/NearbyManager';


const DiscoveryScreen = ({ navigation }) => {
    const [isScanning, setIsScanning] = useState(false);

    // User state (Atomic selectors to prevent re-renders)
    const name = useUserStore(state => state.name);
    const interest = useUserStore(state => state.interest);
    const status = useUserStore(state => state.status);
    const avatar = useUserStore(state => state.avatar);
    const isAdvertising = useUserStore(state => state.isAdvertising);
    const setAdvertising = useUserStore(state => state.setAdvertising);

    // Devices state (Atomic selectors)
    const nearbyDevices = useDevicesStore(state => state.nearbyDevices);
    const addDevice = useDevicesStore(state => state.addDevice);
    const clearDevices = useDevicesStore(state => state.clearDevices);
    const setConnectedDevice = useDevicesStore(state => state.setConnectedDevice);

    const clearMessages = useChatStore((state) => state.clearMessages);

    // Memoize startDiscovery
    const startDiscovery = useCallback(async () => {
        setIsScanning(true);
        // clearDevices(); // Don't clear immediately, let new updates refresh the list
        const success = await NearbyManager.startDiscovery();
        if (!success) {
            setIsScanning(false);
        }
    }, [clearDevices]);

    useEffect(() => {
        // Set up NearbyManager event listeners
        NearbyManager.setEventListeners({
            onDeviceFound: (device) => {
                console.log('Device found:', device);
                addDevice(device);
            },
            onMessageReceived: (payload) => {
                console.log('Background message:', payload);
            },
            onError: (error) => {
                console.error('Nearby error:', error);
            },
        });

        startDiscovery();

        // Cleanup
        return () => {
            NearbyManager.stopAll();
        };
    }, [addDevice, startDiscovery]);

    const toggleAdvertising = async (value) => {
        if (value) {
            const success = await NearbyManager.startAdvertising({ name, interest, status, avatar });
            if (success) {
                setAdvertising(true);
                startDiscovery();
            }
        } else {
            await NearbyManager.stopAll();
            setAdvertising(false);
            setIsScanning(false);
        }
    };

    const handleConnectToDevice = async (device) => {
        setConnectedDevice(device);
        clearMessages();
        navigation.navigate('Chat');
    };

    const getStatusColor = (status) => {
        switch (status) {
            case 'Available': return '#34C759';
            case 'Dining': return '#FF9500';
            case 'Studying': return '#5856D6';
            case 'Coffee': return '#AF52DE';
            default: return '#8E8E93';
        }
    };

    const renderDevice = ({ item }) => (
        <TouchableOpacity
            style={styles.deviceCard}
            onPress={() => handleConnectToDevice(item)}
            activeOpacity={0.7}
        >
            <View style={styles.deviceAvatarContainer}>
                {item.avatar_url ? (
                    <Image source={{ uri: item.avatar_url }} style={styles.deviceAvatar} />
                ) : (
                    <View style={[styles.deviceAvatar, styles.placeholderAvatar]}>
                        <Text style={styles.initials}>{item.name ? item.name.substring(0, 2).toUpperCase() : '??'}</Text>
                    </View>
                )}
                {/* Status Dot */}
                <View style={[styles.statusDot, { backgroundColor: getStatusColor(item.status) }]} />
            </View>

            <View style={styles.deviceInfo}>
                <View style={styles.nameRow}>
                    <Text style={styles.deviceName}>{item.name}</Text>
                    {item.status && (
                        <View style={[styles.statusBadge, { backgroundColor: getStatusColor(item.status) + '20' }]}>
                            <Text style={[styles.statusText, { color: getStatusColor(item.status) }]}>
                                {item.status}
                            </Text>
                        </View>
                    )}
                </View>
                <Text style={styles.deviceInterest} numberOfLines={1}>
                    {item.interest || 'Available for chat'}
                </Text>
            </View>

            <Ionicons name="chatbubble-ellipses-outline" size={24} color="#007AFF" />
        </TouchableOpacity>
    );

    return (
        <View style={styles.container}>
            <StatusBar barStyle="light-content" />

            {/* Professional Header */}
            <View style={styles.header}>
                <View>
                    <Text style={styles.headerTitle}>Nearby</Text>
                    <Text style={styles.headerSubtitle}>University Cafeteria</Text>
                </View>
                <TouchableOpacity onPress={() => navigation.navigate('ProfileSetup')} style={styles.profileButton}>
                    {avatar ? (
                        <Image source={{ uri: avatar }} style={styles.headerAvatar} />
                    ) : (
                        <View style={[styles.headerAvatar, { backgroundColor: '#E1E1E1', justifyContent: 'center', alignItems: 'center' }]}>
                            <Ionicons name="person" size={16} color="#666" />
                        </View>
                    )}
                </TouchableOpacity>
            </View>

            {/* Content */}
            <View style={styles.content}>

                {/* Broadcast Control */}
                <View style={styles.controlCard}>
                    <View style={styles.controlInfo}>
                        <Text style={styles.controlTitle}>Visibility</Text>
                        <Text style={styles.controlSubtitle}>
                            {isAdvertising ? 'You are visible to others' : 'You are hidden'}
                        </Text>
                    </View>
                    <Switch
                        value={isAdvertising}
                        onValueChange={toggleAdvertising}
                        trackColor={{ false: '#E0E0E0', true: '#34C759' }}
                        thumbColor={'white'}
                        ios_backgroundColor="#E0E0E0"
                    />
                </View>

                {/* List Header */}
                <View style={styles.listHeader}>
                    <Text style={styles.sectionTitle}>Students around you</Text>
                    {isScanning && <ActivityIndicator size="small" color="#666" />}
                </View>

                {/* List */}
                <FlatList
                    data={nearbyDevices}
                    renderItem={renderDevice}
                    keyExtractor={(item) => item.id}
                    contentContainerStyle={styles.listContent}
                    showsVerticalScrollIndicator={false}
                    ListEmptyComponent={
                        <View style={styles.emptyState}>
                            <View style={styles.emptyIconBg}>
                                <Ionicons name="people-outline" size={40} color="#999" />
                            </View>
                            <Text style={styles.emptyTitle}>No one here yet</Text>
                            <Text style={styles.emptyText}>
                                Users nearby will appear here automatically.
                                Make sure everyone enables visibility.
                            </Text>


                        </View>
                    }
                />
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#F2F4F7',
    },
    header: {
        backgroundColor: '#007AFF',
        paddingTop: 60,
        paddingBottom: 20,
        paddingHorizontal: 20,
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
    },
    headerTitle: {
        fontSize: 28,
        fontWeight: '800',
        color: 'white',
        letterSpacing: -0.5,
    },
    headerSubtitle: {
        fontSize: 14,
        color: 'rgba(255,255,255,0.8)',
        fontWeight: '600',
        marginTop: 2,
    },
    profileButton: {
        shadowColor: 'black',
        shadowOpacity: 0.2,
        shadowRadius: 4,
        elevation: 4,
    },
    headerAvatar: {
        width: 40,
        height: 40,
        borderRadius: 20,
        borderWidth: 2,
        borderColor: 'white',
    },
    content: {
        flex: 1,
        paddingHorizontal: 16,
    },
    controlCard: {
        backgroundColor: 'white',
        marginTop: 16,
        padding: 16,
        borderRadius: 16,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.05,
        shadowRadius: 8,
        elevation: 2,
    },
    controlTitle: {
        fontSize: 16,
        fontWeight: '700',
        color: '#101828',
    },
    controlSubtitle: {
        fontSize: 13,
        color: '#667085',
        marginTop: 2,
    },
    sectionTitle: {
        fontSize: 14,
        fontWeight: '700',
        color: '#667085',
        textTransform: 'uppercase',
        letterSpacing: 0.5,
    },
    listHeader: {
        marginTop: 24,
        marginBottom: 12,
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
    },
    listContent: {
        paddingBottom: 30,
    },
    deviceCard: {
        backgroundColor: 'white',
        padding: 16,
        borderRadius: 16,
        marginBottom: 12,
        flexDirection: 'row',
        alignItems: 'center',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.05,
        shadowRadius: 4,
        elevation: 2,
    },
    deviceAvatarContainer: {
        position: 'relative',
        marginRight: 16,
    },
    deviceAvatar: {
        width: 56,
        height: 56,
        borderRadius: 28,
    },
    placeholderAvatar: {
        backgroundColor: '#F2F4F7',
        alignItems: 'center',
        justifyContent: 'center',
    },
    initials: {
        fontSize: 20,
        fontWeight: '700',
        color: '#98A2B3',
    },
    statusDot: {
        position: 'absolute',
        bottom: 2,
        right: 2,
        width: 14,
        height: 14,
        borderRadius: 7,
        borderWidth: 2,
        borderColor: 'white',
    },
    deviceInfo: {
        flex: 1,
    },
    nameRow: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 4,
    },
    deviceName: {
        fontSize: 16,
        fontWeight: '700',
        color: '#101828',
        marginRight: 8,
    },
    statusBadge: {
        paddingHorizontal: 8,
        paddingVertical: 2,
        borderRadius: 12,
    },
    statusText: {
        fontSize: 10,
        fontWeight: '700',
        textTransform: 'uppercase',
    },
    deviceInterest: {
        fontSize: 14,
        color: '#667085',
    },
    emptyState: {
        marginTop: 60,
        alignItems: 'center',
        paddingHorizontal: 40,
    },
    emptyIconBg: {
        width: 80,
        height: 80,
        borderRadius: 40,
        backgroundColor: '#F2F4F7',
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom: 16,
    },
    emptyTitle: {
        fontSize: 18,
        fontWeight: '700',
        color: '#101828',
        marginBottom: 8,
    },
    emptyText: {
        fontSize: 14,
        color: '#667085',
        textAlign: 'center',
        lineHeight: 20,
    },

});

export default DiscoveryScreen;
