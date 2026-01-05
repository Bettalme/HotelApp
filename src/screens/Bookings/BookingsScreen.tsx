import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { colors, spacing, typography } from '../../theme/colors';

const BookingsScreen = () => {
    return (
        <View style={styles.container}>
            <Text style={styles.title}>My Bookings</Text>
            <View style={styles.emptyState}>
                <Text style={styles.emptyText}>No upcoming bookings</Text>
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
        marginBottom: spacing.m,
        color: colors.primary,
    },
    emptyState: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
    },
    emptyText: {
        ...typography.body,
        color: colors.textLight,
    },
});

export default BookingsScreen;
