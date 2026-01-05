import React, { useRef } from 'react';
import { View, Text, Image, StyleSheet, TouchableOpacity, Animated } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Room } from '../types/room';
import { colors, spacing, typography } from '../theme/colors';
import { responsive } from '../utils/responsive';

interface RoomCardProps {
    room: Room;
    onPress: () => void;
}

const RoomCard: React.FC<RoomCardProps> = ({ room, onPress }) => {
    const scaleAnim = useRef(new Animated.Value(1)).current;

    const handlePressIn = () => {
        Animated.spring(scaleAnim, {
            toValue: 0.97,
            useNativeDriver: true,
        }).start();
    };

    const handlePressOut = () => {
        Animated.spring(scaleAnim, {
            toValue: 1,
            friction: 3,
            tension: 40,
            useNativeDriver: true,
        }).start();
    };

    return (
        <TouchableOpacity
            onPress={onPress}
            onPressIn={handlePressIn}
            onPressOut={handlePressOut}
            activeOpacity={1}
        >
            <Animated.View style={[styles.card, { transform: [{ scale: scaleAnim }] }]}>
                <Image source={{ uri: room.image }} style={styles.image} />
                <View style={styles.content}>
                    <View style={styles.header}>
                        <Text style={styles.name} numberOfLines={1}>{room.name}</Text>
                        <View style={styles.ratingContainer}>
                            <Ionicons name="star" size={14} color={colors.secondary} />
                            <Text style={styles.rating}>{room.rating}</Text>
                        </View>
                    </View>
                    <View style={styles.details}>
                        <View style={styles.typeTag}>
                            <Text style={styles.typeText}>{room.type}</Text>
                        </View>
                        <Text style={styles.price}>${room.price}<Text style={styles.perNight}>/night</Text></Text>
                    </View>
                </View>
            </Animated.View>
        </TouchableOpacity>
    );
};

const IMAGE_HEIGHT = responsive.isTablet ? 280 : responsive.isSmallDevice ? 180 : 200;

const styles = StyleSheet.create({
    card: {
        backgroundColor: colors.card,
        borderRadius: 16,
        overflow: 'hidden',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.1,
        shadowRadius: 12,
        elevation: 5,
    },
    image: {
        width: '100%',
        height: IMAGE_HEIGHT,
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
    ratingContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 4,
    },
    rating: {
        fontSize: 14,
        fontWeight: '600',
        color: colors.text,
    },
    details: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
    },
    typeTag: {
        backgroundColor: colors.primary + '15',
        paddingHorizontal: spacing.s,
        paddingVertical: 4,
        borderRadius: 6,
    },
    typeText: {
        color: colors.primary,
        fontSize: 12,
        fontWeight: '600',
    },
    price: {
        ...typography.h3,
        color: colors.primary,
    },
    perNight: {
        fontSize: 14,
        color: colors.textLight,
        fontWeight: 'normal',
    },
});

export default RoomCard;
