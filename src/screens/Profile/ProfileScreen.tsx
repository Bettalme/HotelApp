import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, TextInput, Alert, ScrollView } from 'react-native';
import { useAuth } from '../../context/AuthContext';
import { colors, spacing, typography } from '../../theme/colors';
import { Ionicons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import { BottomTabNavigationProp } from '@react-navigation/bottom-tabs';
import { TabParamList } from '../../types/navigation';

const ProfileScreen = () => {
    const { user, logout } = useAuth();
    const navigation = useNavigation<BottomTabNavigationProp<TabParamList>>();
    const [isEditing, setIsEditing] = useState(false);
    const [name, setName] = useState(user?.name || '');
    const [email, setEmail] = useState(user?.email || '');

    const handleSave = () => {
        // In a real app, this would call an API
        Alert.alert('Success', 'Profile updated successfully');
        setIsEditing(false);
    };

    return (
        <ScrollView style={styles.container}>
            <Text style={styles.title}>Profile</Text>

            <View style={styles.card}>
                <View style={styles.header}>
                    <View style={styles.avatar}>
                        <Text style={styles.avatarText}>{user?.name[0]}</Text>
                    </View>
                    <View>
                        <Text style={styles.headerName}>{user?.name}</Text>
                        <Text style={styles.headerEmail}>{user?.email}</Text>
                    </View>
                </View>

                <View style={styles.divider} />

                <View style={styles.form}>
                    <View style={styles.inputGroup}>
                        <Text style={styles.label}>Full Name</Text>
                        {isEditing ? (
                            <TextInput
                                style={styles.input}
                                value={name}
                                onChangeText={setName}
                            />
                        ) : (
                            <Text style={styles.value}>{name}</Text>
                        )}
                    </View>

                    <View style={styles.inputGroup}>
                        <Text style={styles.label}>Email Address</Text>
                        {isEditing ? (
                            <TextInput
                                style={styles.input}
                                value={email}
                                onChangeText={setEmail}
                                keyboardType="email-address"
                            />
                        ) : (
                            <Text style={styles.value}>{email}</Text>
                        )}
                    </View>
                </View>

                <View style={styles.actionButtons}>
                    {isEditing ? (
                        <TouchableOpacity style={styles.saveButton} onPress={handleSave}>
                            <Text style={styles.saveButtonText}>Save Changes</Text>
                        </TouchableOpacity>
                    ) : (
                        <TouchableOpacity style={styles.editButton} onPress={() => setIsEditing(true)}>
                            <Text style={styles.editButtonText}>Edit Profile</Text>
                        </TouchableOpacity>
                    )}
                </View>
            </View>

            <TouchableOpacity style={styles.menuItem} onPress={() => navigation.navigate('Bookings')}>
                <View style={styles.menuLeft}>
                    <Ionicons name="calendar-outline" size={24} color={colors.primary} />
                    <Text style={styles.menuText}>My Bookings</Text>
                </View>
                <Ionicons name="chevron-forward" size={24} color={colors.textLight} />
            </TouchableOpacity>

            <TouchableOpacity style={styles.menuItem}>
                <View style={styles.menuLeft}>
                    <Ionicons name="settings-outline" size={24} color={colors.primary} />
                    <Text style={styles.menuText}>Settings</Text>
                </View>
                <Ionicons name="chevron-forward" size={24} color={colors.textLight} />
            </TouchableOpacity>

            {/* Dev Only: Seed Button */}
            <TouchableOpacity style={styles.menuItem} onPress={async () => {
                const { RoomService } = require('../../services/RoomService');
                await RoomService.seedRooms();
                alert('Database seeded!');
            }}>
                <View style={styles.menuLeft}>
                    <Ionicons name="cloud-upload-outline" size={24} color={colors.secondary} />
                    <Text style={styles.menuText}>Seed Database (Dev)</Text>
                </View>
            </TouchableOpacity>

            <TouchableOpacity style={styles.logoutButton} onPress={logout}>
                <Text style={styles.logoutText}>Log Out</Text>
            </TouchableOpacity>
        </ScrollView>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        padding: spacing.m,
        backgroundColor: colors.background,
    },
    title: {
        ...typography.h1,
        marginBottom: spacing.l,
        color: colors.primary,
        marginTop: spacing.xl,
    },
    card: {
        backgroundColor: colors.card,
        borderRadius: 16,
        padding: spacing.l,
        marginBottom: spacing.l,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 8,
        elevation: 4,
    },
    header: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: spacing.m,
    },
    avatar: {
        width: 60,
        height: 60,
        borderRadius: 30,
        backgroundColor: colors.secondary,
        alignItems: 'center',
        justifyContent: 'center',
    },
    avatarText: {
        color: '#fff',
        fontSize: 24,
        fontWeight: 'bold',
    },
    headerName: {
        ...typography.h3,
    },
    headerEmail: {
        color: colors.textLight,
    },
    divider: {
        height: 1,
        backgroundColor: colors.border,
        marginVertical: spacing.l,
    },
    form: {
        gap: spacing.m,
    },
    inputGroup: {
        gap: 4,
    },
    label: {
        fontSize: 12,
        color: colors.textLight,
        fontWeight: '600',
    },
    value: {
        fontSize: 16,
        color: colors.text,
    },
    input: {
        borderWidth: 1,
        borderColor: colors.border,
        borderRadius: 8,
        padding: spacing.s,
        fontSize: 16,
        color: colors.text,
    },
    actionButtons: {
        marginTop: spacing.l,
    },
    editButton: {
        alignItems: 'center',
        padding: spacing.m,
        borderWidth: 1,
        borderColor: colors.primary,
        borderRadius: 8,
    },
    editButtonText: {
        color: colors.primary,
        fontWeight: 'bold',
    },
    saveButton: {
        alignItems: 'center',
        padding: spacing.m,
        backgroundColor: colors.primary,
        borderRadius: 8,
    },
    saveButtonText: {
        color: '#fff',
        fontWeight: 'bold',
    },
    menuItem: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        backgroundColor: colors.card,
        padding: spacing.m,
        borderRadius: 12,
        marginBottom: spacing.m,
    },
    menuLeft: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: spacing.m,
    },
    menuText: {
        fontSize: 16,
        fontWeight: '500',
        color: colors.text,
    },
    logoutButton: {
        marginTop: spacing.xl,
        backgroundColor: colors.danger + '20', // transparent red
        padding: spacing.m,
        borderRadius: 12,
        alignItems: 'center',
        marginBottom: spacing.xxl,
    },
    logoutText: {
        color: colors.danger,
        fontWeight: 'bold',
        fontSize: 16,
    },
});

export default ProfileScreen;
