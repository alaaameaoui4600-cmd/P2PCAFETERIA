/**
 * ProfileSetupScreen.js - First-time user profile setup
 * 
 * Professional UI with Avatar upload and Status selection
 */

import { Ionicons } from '@expo/vector-icons';
import * as ImagePicker from 'expo-image-picker';
import { useState } from 'react';
import {
    Alert,
    Image,
    KeyboardAvoidingView,
    Platform,
    ScrollView,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import useUserStore from '../store/userStore';
import NearbyManager from '../utils/NearbyManager';

const STATUS_OPTIONS = [
    { id: 'Available', label: 'Available', icon: 'checkmark-circle', color: '#34C759' },
    { id: 'Dining', label: 'Dining', icon: 'fast-food', color: '#FF9500' },
    { id: 'Studying', label: 'Studying', icon: 'book', color: '#5856D6' },
    { id: 'Coffee', label: 'Coffee', icon: 'cafe', color: '#AF52DE' },
];

const ProfileSetupScreen = ({ navigation }) => {
    // Get existing profile from store individually to prevent infinite loop (object identity)
    const storedName = useUserStore(state => state.name);
    const storedInterest = useUserStore(state => state.interest);
    const storedStatus = useUserStore(state => state.status);
    const storedAvatar = useUserStore(state => state.avatar);
    const setProfile = useUserStore(state => state.setProfile);

    // Initialize local state with stored values (or defaults)
    const [name, setName] = useState(storedName || '');
    const [interest, setInterest] = useState(storedInterest || '');
    const [status, setStatus] = useState(storedStatus || 'Available');
    const [avatar, setAvatar] = useState(storedAvatar || null);

    const pickImage = async () => {
        // Request permissions first
        const { status } = await ImagePicker.requestMediaLibraryPermissionsAsync();
        if (status !== 'granted') {
            Alert.alert('Sorry', 'We need camera roll permissions to make this work!');
            return;
        }

        let result = await ImagePicker.launchImageLibraryAsync({
            mediaTypes: ImagePicker.MediaTypeOptions.Images,
            allowsEditing: true,
            aspect: [1, 1],
            quality: 0.5,
            base64: true,
        });

        if (!result.canceled) {
            // Store the URI for display, and use base64 (if small) or just URI for local
            // For P2P with Supabase, ideally we upload to Storage, but for this MVP:
            // We will store the base64 string directly if < 100kb, or just the URI if local only.
            // WARNING: Storing large base64 strings in Supabase rows is bad practice but fits this "No specific backend logic" MVP constraint.
            // Better approach for MVP: usage of 'expo-image-picker' base64.
            const base64Img = `data:image/jpeg;base64,${result.assets[0].base64}`;
            setAvatar(base64Img);
        }
    };

    const handleSave = () => {
        if (!name.trim()) {
            Alert.alert('Required', 'Please enter your name');
            return;
        }
        if (!interest.trim()) {
            Alert.alert('Required', 'Please enter a topic');
            return;
        }

        const newProfile = {
            name: name.trim(),
            interest: interest.trim(),
            status,
            avatar,
        };

        setProfile(newProfile);

        // Update functionality while broadcasting
        NearbyManager.updateProfile(newProfile);

        if (navigation.canGoBack()) {
            navigation.goBack();
        } else {
            navigation.replace('Discovery');
        }
    };

    return (
        <SafeAreaView style={styles.container}>
            <KeyboardAvoidingView
                behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
                style={styles.keyboardView}
            >
                <ScrollView contentContainerStyle={styles.scrollContent}>
                    <View style={styles.header}>
                        <View style={styles.iconContainer}>
                            <Ionicons name="person" size={40} color="#007AFF" />
                        </View>
                        <Text style={styles.title}>Your Profile</Text>
                        <Text style={styles.subtitle}>Let others know who you are</Text>
                    </View>

                    {/* Avatar Picker */}
                    <TouchableOpacity style={styles.avatarContainer} onPress={pickImage}>
                        {avatar ? (
                            <Image source={{ uri: avatar }} style={styles.avatarImage} />
                        ) : (
                            <View style={styles.avatarPlaceholder}>
                                <Ionicons name="camera" size={32} color="#999" />
                                <Text style={styles.avatarText}>Add Photo</Text>
                            </View>
                        )}
                        <View style={styles.editBadge}>
                            <Ionicons name="pencil" size={12} color="white" />
                        </View>
                    </TouchableOpacity>

                    <View style={styles.form}>
                        {/* Name Input */}
                        <View style={styles.inputGroup}>
                            <Text style={styles.label}>Full Name</Text>
                            <TextInput
                                style={styles.input}
                                placeholder="Enter your full name"
                                placeholderTextColor="#98A2B3"
                                value={name}
                                onChangeText={setName}
                                autoCapitalize="words"
                            />
                        </View>

                        {/* Status Selector */}
                        <View style={styles.inputGroup}>
                            <Text style={styles.label}>Current Status</Text>
                            <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.statusRow}>
                                {STATUS_OPTIONS.map((opt) => (
                                    <TouchableOpacity
                                        key={opt.id}
                                        style={[
                                            styles.statusChip,
                                            status === opt.id && { backgroundColor: opt.color, borderColor: opt.color }
                                        ]}
                                        onPress={() => setStatus(opt.id)}
                                    >
                                        <Ionicons
                                            name={opt.icon}
                                            size={16}
                                            color={status === opt.id ? 'white' : opt.color}
                                            style={{ marginRight: 6 }}
                                        />
                                        <Text style={[
                                            styles.statusLabel,
                                            status === opt.id && { color: 'white' }
                                        ]}>
                                            {opt.label}
                                        </Text>
                                    </TouchableOpacity>
                                ))}
                            </ScrollView>
                        </View>

                        {/* Interest Input */}
                        <View style={styles.inputGroup}>
                            <Text style={styles.label}>What are you here for?</Text>
                            <TextInput
                                style={styles.input}
                                placeholder="Share your activity or topic..."
                                placeholderTextColor="#98A2B3"
                                value={interest}
                                onChangeText={setInterest}
                                maxLength={60}
                            />
                            <Text style={styles.hint}>Visible to nearby students</Text>
                        </View>

                        <TouchableOpacity style={styles.button} onPress={handleSave}>
                            <Text style={styles.buttonText}>Start Discovering</Text>
                            <Ionicons name="arrow-forward" size={20} color="white" style={{ marginLeft: 8 }} />
                        </TouchableOpacity>
                    </View>
                </ScrollView>
            </KeyboardAvoidingView>
        </SafeAreaView>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#F2F4F7', // Professional light gray
    },
    keyboardView: {
        flex: 1,
    },
    scrollContent: {
        padding: 24,
    },
    header: {
        alignItems: 'center',
        marginBottom: 32,
    },
    iconContainer: {
        width: 80,
        height: 80,
        borderRadius: 40,
        backgroundColor: '#E3F2FD',
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom: 16,
    },
    title: {
        fontSize: 28,
        fontWeight: 'bold',
        color: '#101828', // Dark slate
        marginBottom: 8,
    },
    subtitle: {
        fontSize: 16,
        color: '#667085',
        textAlign: 'center',
    },
    avatarContainer: {
        alignSelf: 'center',
        marginBottom: 32,
        position: 'relative',
    },
    avatarPlaceholder: {
        width: 120,
        height: 120,
        borderRadius: 60,
        backgroundColor: '#E0E0E0',
        justifyContent: 'center',
        alignItems: 'center',
        borderWidth: 3,
        borderColor: 'white',
    },
    avatarImage: {
        width: 120,
        height: 120,
        borderRadius: 60,
        borderWidth: 3,
        borderColor: 'white',
    },
    avatarText: {
        fontSize: 14,
        color: '#666',
        marginTop: 4,
        fontWeight: '500',
    },
    editBadge: {
        position: 'absolute',
        bottom: 0,
        right: 0,
        backgroundColor: '#007AFF',
        width: 32,
        height: 32,
        borderRadius: 16,
        justifyContent: 'center',
        alignItems: 'center',
        borderWidth: 2,
        borderColor: 'white',
    },
    form: {
        backgroundColor: 'white',
        borderRadius: 20,
        padding: 24,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.05,
        shadowRadius: 12,
        elevation: 2,
    },
    inputGroup: {
        marginBottom: 24,
    },
    label: {
        fontSize: 14,
        fontWeight: '700',
        color: '#344054',
        marginBottom: 8,
        textTransform: 'uppercase',
        letterSpacing: 0.5,
    },
    input: {
        backgroundColor: '#F9FAFB',
        borderWidth: 1,
        borderColor: '#D0D5DD',
        borderRadius: 12,
        padding: 16,
        fontSize: 16,
        color: '#101828',
    },
    statusRow: {
        flexDirection: 'row',
        marginTop: 4,
    },
    statusChip: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingVertical: 8,
        paddingHorizontal: 12,
        borderRadius: 20,
        borderWidth: 1,
        borderColor: '#E0E0E0',
        marginRight: 8,
        backgroundColor: 'white',
    },
    statusLabel: {
        fontSize: 14,
        fontWeight: '600',
        color: '#344054',
    },
    hint: {
        fontSize: 13,
        color: '#667085',
        marginTop: 6,
    },
    button: {
        backgroundColor: '#007AFF',
        borderRadius: 14,
        paddingVertical: 18,
        flexDirection: 'row',
        justifyContent: 'center',
        alignItems: 'center',
        marginTop: 8,
        shadowColor: '#007AFF',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.2,
        shadowRadius: 8,
        elevation: 4,
    },
    buttonText: {
        color: 'white',
        fontSize: 16,
        fontWeight: '700',
        letterSpacing: 0.5,
    },
});

export default ProfileSetupScreen;
