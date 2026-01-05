import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, ScrollView, Image, TouchableOpacity, ActivityIndicator } from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { SafeAreaView } from 'react-native-safe-area-context';
import { RootStackParamList } from '../../types/navigation';
import { RoomService } from '../../services/RoomService';
import { Room } from '../../types/room';
import { colors, spacing, typography } from '../../theme/colors';
import { Ionicons } from '@expo/vector-icons';

type Props = NativeStackScreenProps<RootStackParamList, 'RoomDetails'>;

const RoomDetailsScreen = ({ route, navigation }: Props) => {
    const { roomId } = route.params;
    const [room, setRoom] = useState<Room | null>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        loadRoom();
    }, [roomId]);

    const loadRoom = async () => {
        setLoading(true);
        const data = await RoomService.getRoomById(roomId);
        if (data) setRoom(data);
        setLoading(false);
    };

    if (loading || !room) {
        return (
            <View style={styles.loadingContainer}>
                <ActivityIndicator size="large" color={colors.primary} />
            </View>
        );
    }

    return (
        <View style={styles.container}>
            <ScrollView contentContainerStyle={styles.scrollContent}>
                <View style={styles.imageContainer}>
                    <Image source={{ uri: room.image }} style={styles.image} />
                    <TouchableOpacity style={styles.backButton} onPress={() => navigation.goBack()}>
                        <Ionicons name="arrow-back" size={24} color="#fff" />
                    </TouchableOpacity>
                </View>

                <View style={styles.content}>
                    <View style={styles.header}>
                        <View style={styles.titleRow}>
                            <Text style={styles.name}>{room.name}</Text>
                            <View style={styles.ratingBadge}>
                                <Ionicons name="star" size={14} color="#fff" />
                                <Text style={styles.ratingText}>{room.rating}</Text>
                            </View>
                        </View>
                        <Text style={styles.location}>Luxury Wing • {room.type}</Text>
                    </View>

                    <View style={styles.divider} />

                    <Text style={styles.sectionTitle}>Description</Text>
                    <Text style={styles.description}>{room.description}</Text>

                    <Text style={styles.sectionTitle}>Amenities</Text>
                    <View style={styles.amenitiesGrid}>
                        {room.amenities.map((amenity, index) => (
                            <View key={index} style={styles.amenityItem}>
                                <Ionicons name="checkmark-circle-outline" size={20} color={colors.secondary} />
                                <Text style={styles.amenityText}>{amenity}</Text>
                            </View>
                        ))}
                    </View>

                    <View style={styles.divider} />

                    <View style={styles.infoRow}>
                        <View style={styles.infoItem}>
                            <Text style={styles.infoLabel}>Max Guests</Text>
                            <Text style={styles.infoValue}>{room.maxGuests}</Text>
                        </View>
                        <View style={styles.infoItem}>
                            <Text style={styles.infoLabel}>Size</Text>
                            <Text style={styles.infoValue}>45 m²</Text>
                        </View>
                    </View>
                </View>
            </ScrollView>

            {/* Bottom Action Bar */}
            <View style={styles.footer}>
                <View>
                    <Text style={styles.priceLabel}>Total Price</Text>
                    <Text style={styles.footerPrice}>${room.price}<Text style={styles.footerPerNight}>/night</Text></Text>
                </View>
                <TouchableOpacity style={styles.bookButton} onPress={() => navigation.navigate('BookingForm', { roomId: room.id })}>
                    <Text style={styles.bookButtonText}>Book Now</Text>
                </TouchableOpacity>
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: colors.background,
    },
    loadingContainer: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: colors.background,
    },
    scrollContent: {
        paddingBottom: 100,
    },
    imageContainer: {
        position: 'relative',
        height: 300,
    },
    image: {
        width: '100%',
        height: '100%',
    },
    backButton: {
        position: 'absolute',
        top: 50, // safe area approximation
        left: spacing.m,
        backgroundColor: 'rgba(0,0,0,0.3)',
        padding: 8,
        borderRadius: 20,
    },
    content: {
        padding: spacing.l,
        borderTopLeftRadius: 24,
        borderTopRightRadius: 24,
        marginTop: -24,
        backgroundColor: colors.background,
    },
    header: {
        marginBottom: spacing.l,
    },
    titleRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: spacing.xs,
    },
    name: {
        ...typography.h2,
        flex: 1,
        marginRight: spacing.m,
    },
    ratingBadge: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: colors.secondary,
        paddingHorizontal: 8,
        paddingVertical: 4,
        borderRadius: 12,
        gap: 4,
    },
    ratingText: {
        color: '#fff',
        fontWeight: 'bold',
        fontSize: 14,
    },
    location: {
        ...typography.body,
        color: colors.textLight,
    },
    divider: {
        height: 1,
        backgroundColor: colors.border,
        marginVertical: spacing.l,
    },
    sectionTitle: {
        ...typography.h3,
        marginBottom: spacing.s,
    },
    description: {
        ...typography.body,
        lineHeight: 24,
        color: colors.text,
        marginBottom: spacing.l,
    },
    amenitiesGrid: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        gap: spacing.m,
    },
    amenityItem: {
        flexDirection: 'row',
        alignItems: 'center',
        width: '45%',
        gap: spacing.s,
    },
    amenityText: {
        color: colors.text,
        fontSize: 14,
    },
    infoRow: {
        flexDirection: 'row',
        justifyContent: 'space-around',
    },
    infoItem: {
        alignItems: 'center',
    },
    infoLabel: {
        color: colors.textLight,
        fontSize: 12,
        marginBottom: 4,
    },
    infoValue: {
        fontWeight: 'bold',
        fontSize: 16,
        color: colors.text,
    },
    footer: {
        position: 'absolute',
        bottom: 0,
        left: 0,
        right: 0,
        backgroundColor: colors.card,
        padding: spacing.l,
        paddingBottom: 34,
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        borderTopWidth: 1,
        borderTopColor: colors.border,
        elevation: 20,
    },
    priceLabel: {
        fontSize: 12,
        color: colors.textLight,
    },
    footerPrice: {
        fontSize: 24,
        fontWeight: 'bold',
        color: colors.primary,
    },
    footerPerNight: {
        fontSize: 14,
        color: colors.textLight,
        fontWeight: 'normal',
    },
    bookButton: {
        backgroundColor: colors.primary,
        paddingHorizontal: spacing.xl,
        paddingVertical: spacing.m,
        borderRadius: 12,
    },
    bookButtonText: {
        color: '#fff',
        fontWeight: 'bold',
        fontSize: 16,
    },
});

export default RoomDetailsScreen;
