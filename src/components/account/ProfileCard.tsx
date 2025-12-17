import { Colors } from '@/src/constants/Colors';
import { MaterialIcons } from '@expo/vector-icons';
import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';

interface UserData {
    name: string;
    email: string;
    initials: string;
}

interface ProfileCardProps {
    user: UserData;
    onEditPress?: () => void;
}

export const ProfileCard: React.FC<ProfileCardProps> = ({ user, onEditPress }) => {
    return (
        <View style={styles.profileCard}>
            <View style={styles.avatarContainer}>
                <Text style={styles.avatarText}>{user.initials}</Text>
            </View>
            <View style={styles.userInfo}>
                <Text style={styles.userName}>{user.name}</Text>
                <Text style={styles.userEmail}>{user.email}</Text>
            </View>
            <TouchableOpacity style={styles.editButton} onPress={onEditPress}>
                <MaterialIcons name="edit" size={20} color={Colors.text.secondary} />
            </TouchableOpacity>
        </View>
    );
};

const styles = StyleSheet.create({
    profileCard: {
        backgroundColor: Colors.cardBackground,
        borderRadius: 20,
        padding: 20,
        flexDirection: 'row',
        alignItems: 'center',
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.05,
        shadowRadius: 8,
        elevation: 3,
        marginBottom: 24,
    },
    avatarContainer: {
        width: 60,
        height: 60,
        borderRadius: 30,
        backgroundColor: Colors.avatarBackground,
        justifyContent: 'center',
        alignItems: 'center',
        borderWidth: 2,
        borderColor: Colors.cardBackground,
    },
    avatarText: {
        fontSize: 24,
        fontWeight: '700',
        color: Colors.primary,
    },
    userInfo: {
        flex: 1,
        marginLeft: 16,
    },
    userName: {
        fontSize: 18,
        fontWeight: '700',
        color: Colors.text.primary,
        marginBottom: 4,
    },
    userEmail: {
        fontSize: 14,
        color: Colors.text.tertiary,
    },
    editButton: {
        padding: 8,
    },
});
