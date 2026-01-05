import React from 'react';
import { View, Text, StyleSheet, Image, TouchableOpacity, ViewStyle } from 'react-native';
import { Room } from '../types/room';
import { colors, spacing, typography } from '../theme/colors';
import { Ionicons } from '@expo/vector-icons';

interface RoomCardProps {
    room: Room;
    onPress: () => void;
    style?: ViewStyle;
}

const RoomCard = ({ room, onPress, style }: RoomCardProps) => {
    return (
        <TouchableOpacity style={[styles.card, style]} onPress={onPress} activeOpacity={0.9}>
            <Image source={{ uri: room.image }} style={styles.image} />
            <View style={styles.content}>
                <View style={styles.header}>
                    <Text style={styles.name} numberOfLines={1}>{room.name}</Text>
                    <Text style={styles.price}>
                        ${room.price}<Text style={styles.perNight}>/night</Text>
                    </Text>
                </View>

                <View style={styles.footer}>
                    <View style={styles.ratingContainer}>
                        <Ionicons name="star" size={16} color={colors.secondary} />
                        <Text style={styles.rating}>{room.rating} ({room.reviewsCount})</Text>
                    </View>
                    <View style={styles.badge}>
                        <Text style={styles.badgeText}>{room.type}</Text>
                    </View>
                </View>
            </View>
        </TouchableOpacity>
    );
};

const styles = StyleSheet.create({
    card: {
        backgroundColor: colors.card,
        borderRadius: 16,
        overflow: 'hidden',
        marginBottom: spacing.m,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.1,
        shadowRadius: 12,
        elevation: 4,
    },
    image: {
        width: '100%',
        height: 200,
        backgroundColor: colors.border,
    },
    content: {
        padding: spacing.m,
    },
    header: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: spacing.s,
    },
    name: {
        ...typography.h3,
        flex: 1,
        marginRight: spacing.s,
    },
    price: {
        ...typography.h3,
        color: colors.secondary,
    },
    perNight: {
        fontSize: 14,
        color: colors.textLight,
        fontWeight: 'normal',
    },
    footer: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
    },
    ratingContainer: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    rating: {
        marginLeft: spacing.xs,
        color: colors.textLight,
        fontWeight: '600',
    },
    badge: {
        backgroundColor: colors.background,
        paddingHorizontal: spacing.s,
        paddingVertical: 4,
        borderRadius: 8,
    },
    badgeText: {
        color: colors.text,
        fontSize: 12,
        fontWeight: '600',
    },
});

export default RoomCard;
