import { MenuItemData, MenuListItem } from '@/src/components/account/MenuListItem';
import { ProfileCard } from '@/src/components/account/ProfileCard';
import { Colors } from '@/src/constants/Colors';
import { MaterialIcons } from '@expo/vector-icons';
import React from 'react';
import { Alert, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function AccountScreen() {
    // Mock User Data
    const user = {
        name: 'Yahya Bagia',
        email: 'yahya@example.com',
        initials: 'YB',
    };

    // Menu Items
    const menuItems: MenuItemData[] = [
        { id: 1, title: 'Overview', icon: 'dashboard' as const },
        { id: 2, title: 'Settings', icon: 'settings' as const },
        { id: 3, title: 'Saved Items', icon: 'bookmark' as const },
        { id: 4, title: 'Privacy Policy', icon: 'security' as const },
        { id: 5, title: 'Terms & Conditions', icon: 'description' as const },
    ];

    const handleLogout = () => {
        Alert.alert('Logout', 'Are you sure you want to logout?', [
            { text: 'Cancel', style: 'cancel' },
            { text: 'Logout', style: 'destructive', onPress: () => console.log('Logged out') },
        ]);
    };

    return (
        <SafeAreaView style={styles.container}>
            <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>

                {/* Header: App Logo */}
                <View style={styles.header}>
                    <View style={styles.logoContainer}>
                        <MaterialIcons name="map" size={32} color={Colors.primary} />
                        <Text style={styles.logoText}>MapBox App</Text>
                    </View>
                </View>

                {/* User Profile Card */}
                <ProfileCard user={user} />

                {/* Menu List */}
                <View style={styles.menuContainer}>
                    {menuItems.map((item, index) => (
                        <MenuListItem key={item.id} item={item} />
                    ))}
                </View>

                {/* Logout Button */}
                <TouchableOpacity style={styles.logoutButton} onPress={handleLogout}>
                    <MaterialIcons name="logout" size={20} color={Colors.danger} />
                    <Text style={styles.logoutText}>Log Out</Text>
                </TouchableOpacity>

                <View style={styles.versionContainer}>
                    <Text style={styles.versionText}>Version 1.0.0</Text>
                </View>

            </ScrollView>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: Colors.background,
    },
    scrollContent: {
        padding: 20,
    },
    header: {
        marginBottom: 24,
        alignItems: 'center',
        marginTop: 10,
    },
    logoContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 8,
    },
    logoText: {
        fontSize: 24,
        fontWeight: '700',
        color: Colors.primary,
        letterSpacing: 0.5,
    },
    menuContainer: {
        backgroundColor: Colors.cardBackground,
        borderRadius: 20,
        paddingVertical: 8,
        paddingHorizontal: 16,
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.05,
        shadowRadius: 8,
        elevation: 3,
        marginBottom: 24,
    },
    logoutButton: {
        backgroundColor: Colors.cardBackground,
        borderRadius: 16,
        paddingVertical: 16,
        flexDirection: 'row',
        justifyContent: 'center',
        alignItems: 'center',
        gap: 8,
        borderWidth: 1,
        borderColor: Colors.danger,
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.05,
        shadowRadius: 4,
        elevation: 2,
    },
    logoutText: {
        fontSize: 16,
        fontWeight: '600',
        color: Colors.danger,
    },
    versionContainer: {
        alignItems: 'center',
        marginTop: 24,
        marginBottom: 12,
    },
    versionText: {
        color: Colors.text.light,
        fontSize: 12,
    }
});

