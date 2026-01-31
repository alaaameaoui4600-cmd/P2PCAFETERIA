/**
 * ChatScreen.js - P2P chat interface
 * 
 * Real-time messaging with connected peer
 */

import { useEffect, useRef, useState } from 'react';
import {
    Alert,
    FlatList,
    KeyboardAvoidingView,
    Platform,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View,
} from 'react-native';
import useChatStore from '../store/chatStore';
import useDevicesStore from '../store/devicesStore';
import NearbyManager from '../utils/NearbyManager';


const ChatScreen = ({ navigation }) => {
    const [messageText, setMessageText] = useState('');
    const flatListRef = useRef(null);

    // User state
    // const userName = useUserStore((state) => state.name); // Unused

    // Devices state
    const { connectedDevice, clearConnectedDevice } = useDevicesStore();

    // Chat state
    const { messages, addMessage, clearMessages } = useChatStore();

    useEffect(() => {
        if (!connectedDevice) {
            // No connection, go back
            navigation.goBack();
            return;
        }

        // Set up message listener
        NearbyManager.setEventListeners({
            onMessageReceived: (payload) => {
                console.log('Message received:', payload.message);
                // Only add if it's from the person we are chatting with
                // OR if we want to show all messages in a "room" view, but here we filter
                if (payload.endpointId === connectedDevice.id) {
                    addMessage({
                        id: Date.now().toString() + Math.random(),
                        text: payload.message,
                        sender: 'them',
                        timestamp: payload.timestamp,
                    });
                }
            },
        });

        // Cleanup
        return () => {
            // No manual disconnect needed
        };
    }, [connectedDevice, addMessage, clearConnectedDevice, clearMessages, navigation]);

    const handleSendMessage = async () => {
        if (!messageText.trim() || !connectedDevice) {
            return;
        }

        const message = messageText.trim();

        // Add to local state immediately
        addMessage({
            id: Date.now().toString() + Math.random(),
            text: message,
            sender: 'me',
            timestamp: Date.now(),
        });

        // Send via P2P
        const success = await NearbyManager.sendMessage(connectedDevice.id, message);

        if (!success) {
            Alert.alert('Error', 'Failed to send message');
        }

        setMessageText('');

        // Scroll to bottom
        setTimeout(() => {
            flatListRef.current?.scrollToEnd({ animated: true });
        }, 100);
    };

    const handleDisconnect = () => {
        // Just clear state and go back
        clearConnectedDevice();
        clearMessages();
        navigation.goBack();
    };

    const renderMessage = ({ item }) => {
        const isMe = item.sender === 'me';

        return (
            <View
                style={[
                    styles.messageBubble,
                    isMe ? styles.myMessage : styles.theirMessage,
                ]}
            >
                <Text
                    style={[
                        styles.messageText,
                        isMe ? styles.myMessageText : styles.theirMessageText,
                    ]}
                >
                    {item.text}
                </Text>
                <Text
                    style={[
                        styles.timestamp,
                        isMe ? styles.myTimestamp : styles.theirTimestamp,
                    ]}
                >
                    {new Date(item.timestamp).toLocaleTimeString([], {
                        hour: '2-digit',
                        minute: '2-digit',
                    })}
                </Text>
            </View>
        );
    };

    if (!connectedDevice) {
        return (
            <View style={styles.container}>
                <Text>No connection</Text>
            </View>
        );
    }

    return (
        <KeyboardAvoidingView
            behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
            style={styles.container}
            keyboardVerticalOffset={Platform.OS === 'ios' ? 90 : 0}
        >
            {/* Header */}
            <View style={styles.header}>
                <View style={styles.headerLeft}>
                    <TouchableOpacity onPress={() => navigation.goBack()}>
                        <Text style={styles.backButton}>←</Text>
                    </TouchableOpacity>
                    <View>
                        <Text style={styles.headerName}>👤 {connectedDevice.name}</Text>
                        <Text style={styles.headerStatus}>🟢 Connected</Text>
                    </View>
                </View>
                <TouchableOpacity onPress={handleDisconnect} style={styles.disconnectButton}>
                    <Text style={styles.disconnectText}>Disconnect</Text>
                </TouchableOpacity>
            </View>

            {/* Messages List */}
            <FlatList
                ref={flatListRef}
                data={messages}
                renderItem={renderMessage}
                keyExtractor={(item) => item.id}
                contentContainerStyle={styles.messagesContainer}
                onContentSizeChange={() =>
                    flatListRef.current?.scrollToEnd({ animated: true })
                }
            />

            {/* Input */}
            <View style={styles.inputContainer}>
                <TextInput
                    style={styles.input}
                    placeholder="Type a message..."
                    value={messageText}
                    onChangeText={setMessageText}
                    multiline
                    maxLength={500}
                />
                <TouchableOpacity
                    style={[
                        styles.sendButton,
                        !messageText.trim() && styles.sendButtonDisabled,
                    ]}
                    onPress={handleSendMessage}
                    disabled={!messageText.trim()}
                >
                    <Text style={styles.sendButtonText}>Send</Text>
                </TouchableOpacity>
            </View>
        </KeyboardAvoidingView>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#f5f5f5',
    },
    header: {
        backgroundColor: '#007AFF',
        paddingVertical: 16,
        paddingHorizontal: 16,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
    },
    headerLeft: {
        flexDirection: 'row',
        alignItems: 'center',
        flex: 1,
    },
    backButton: {
        fontSize: 28,
        color: 'white',
        marginRight: 12,
    },
    headerName: {
        fontSize: 18,
        fontWeight: '600',
        color: 'white',
    },
    headerStatus: {
        fontSize: 12,
        color: 'rgba(255,255,255,0.9)',
        marginTop: 2,
    },
    disconnectButton: {
        backgroundColor: 'rgba(255,255,255,0.2)',
        paddingHorizontal: 12,
        paddingVertical: 6,
        borderRadius: 8,
    },
    disconnectText: {
        color: 'white',
        fontSize: 14,
        fontWeight: '600',
    },
    messagesContainer: {
        padding: 16,
        paddingBottom: 8,
    },
    messageBubble: {
        maxWidth: '75%',
        padding: 12,
        borderRadius: 16,
        marginBottom: 12,
    },
    myMessage: {
        alignSelf: 'flex-end',
        backgroundColor: '#007AFF',
        borderBottomRightRadius: 4,
    },
    theirMessage: {
        alignSelf: 'flex-start',
        backgroundColor: 'white',
        borderBottomLeftRadius: 4,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.1,
        shadowRadius: 2,
        elevation: 1,
    },
    messageText: {
        fontSize: 16,
        lineHeight: 20,
    },
    myMessageText: {
        color: 'white',
    },
    theirMessageText: {
        color: '#333',
    },
    timestamp: {
        fontSize: 11,
        marginTop: 4,
    },
    myTimestamp: {
        color: 'rgba(255,255,255,0.8)',
        textAlign: 'right',
    },
    theirTimestamp: {
        color: '#999',
    },
    inputContainer: {
        flexDirection: 'row',
        padding: 12,
        backgroundColor: 'white',
        borderTopWidth: 1,
        borderTopColor: '#e0e0e0',
    },
    input: {
        flex: 1,
        backgroundColor: '#f5f5f5',
        borderRadius: 20,
        paddingHorizontal: 16,
        paddingVertical: 10,
        fontSize: 16,
        maxHeight: 100,
        marginRight: 8,
    },
    sendButton: {
        backgroundColor: '#007AFF',
        borderRadius: 20,
        paddingHorizontal: 20,
        justifyContent: 'center',
        alignItems: 'center',
    },
    sendButtonDisabled: {
        backgroundColor: '#ccc',
    },
    sendButtonText: {
        color: 'white',
        fontSize: 16,
        fontWeight: '600',
    },
});

export default ChatScreen;
