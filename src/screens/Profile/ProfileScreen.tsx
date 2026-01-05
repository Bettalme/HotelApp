import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { useAuth } from '../../context/AuthContext';
import { colors, spacing, typography } from '../../theme/colors';

const ProfileScreen = () => {
    const { user, logout } = useAuth();

    return (
        <View style={styles.container}>
            <Text style={styles.title}>Profile</Text>
            <View style={styles.content}>
                <Text style={styles.label}>Name</Text>
                <Text style={styles.value}>{user?.name}</Text>

                <Text style={styles.label}>Email</Text>
                <Text style={styles.value}>{user?.email}</Text>

                <TouchableOpacity style={styles.button} onPress={logout}>
                    <Text style={styles.buttonText}>Log Out</Text>
                </TouchableOpacity>
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        padding: spacing.l,
        backgroundColor: colors.background,
    },
    title: {
        ...typography.h1,
        marginBottom: spacing.xl,
        color: colors.primary,
    },
    content: {
        gap: spacing.m,
    },
    label: {
        ...typography.caption,
        color: colors.textLight,
    },
    value: {
        ...typography.body,
        fontSize: 18,
        fontWeight: '500',
        marginBottom: spacing.s,
    },
    button: {
        marginTop: spacing.xl,
        backgroundColor: colors.danger,
        padding: spacing.m,
        borderRadius: 8,
        alignItems: 'center',
    },
    buttonText: {
        color: '#fff',
        fontWeight: 'bold',
    },
});

export default ProfileScreen;
