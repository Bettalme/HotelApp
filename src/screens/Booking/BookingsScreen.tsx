import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, FlatList, Image, TouchableOpacity, RefreshControl } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Booking } from '../../types/booking';
import { BookingService } from '../../services/BookingService';
import { useAuth } from '../../context/AuthContext';
import { colors, spacing, typography } from '../../theme/colors';
import { Ionicons } from '@expo/vector-icons';
import { TabParamList } from '../../types/navigation';
import { BottomTabScreenProps } from '@react-navigation/bottom-tabs';

type Props = BottomTabScreenProps<TabParamList, 'Bookings'>;

const BookingsScreen = ({ navigation }: Props) => {
    const { user } = useAuth();
    const [bookings, setBookings] = useState<Booking[]>([]);
    const [refreshing, setRefreshing] = useState(false);

    const loadBookings = async () => {
        if (!user) return;
        setRefreshing(true);
        const data = await BookingService.getUserBookings(user.id);
        setBookings(data);
        setRefreshing(false);
    };

    useEffect(() => {
        loadBookings();

        // Refresh on focus
        const unsubscribe = navigation.addListener('focus', () => {
            loadBookings();
        });

        return unsubscribe;
    }, [navigation, user]);

    const getStatusColor = (status: Booking['status']) => {
        switch (status) {
            case 'confirmed': return colors.success;
            case 'pending': return colors.secondary;
            case 'cancelled': return colors.danger;
            default: return colors.textLight;
        }
    };

    const renderItem = ({ item }: { item: Booking }) => (
        <View style={styles.card}>
            <View style={styles.cardHeader}>
                <View>
                    <Text style={styles.roomName}>{item.roomName}</Text>
                    <Text style={styles.date}>{item.checkInDate} - {item.checkOutDate}</Text>
                </View>
                <View style={[styles.statusBadge, { backgroundColor: getStatusColor(item.status) + '20' }]}>
                    <Text style={[styles.statusText, { color: getStatusColor(item.status) }]}>
                        {item.status.toUpperCase()}
                    </Text>
                </View>
            </View>

            <View style={styles.divider} />

            <View style={styles.cardFooter}>
                <Text style={styles.price}>${item.totalPrice}</Text>
                {item.status === 'confirmed' && (
                    <TouchableOpacity
                        style={styles.cancelButton}
                        onPress={async () => {
                            await BookingService.cancelBooking(item.id);
                            loadBookings();
                        }}
                    >
                        <Text style={styles.cancelText}>Cancel</Text>
                    </TouchableOpacity>
                )}
            </View>
        </View>
    );

    return (
        <SafeAreaView style={styles.container}>
            <Text style={styles.title}>My Bookings</Text>

            <FlatList
                data={bookings}
                renderItem={renderItem}
                keyExtractor={item => item.id}
                contentContainerStyle={styles.list}
                refreshControl={
                    <RefreshControl refreshing={refreshing} onRefresh={loadBookings} />
                }
                ListEmptyComponent={
                    <View style={styles.empty}>
                        <Ionicons name="calendar-outline" size={64} color={colors.border} />
                        <Text style={styles.emptyText}>No bookings yet</Text>
                        <TouchableOpacity onPress={() => navigation.navigate('Explore')}>
                            <Text style={styles.linkText}>Find a room</Text>
                        </TouchableOpacity>
                    </View>
                }
            />
        </SafeAreaView>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: colors.background,
        padding: spacing.m,
    },
    title: {
        ...typography.h1,
        color: colors.primary,
        marginBottom: spacing.l,
    },
    list: {
        paddingBottom: spacing.xl,
    },
    card: {
        backgroundColor: colors.card,
        borderRadius: 12,
        padding: spacing.m,
        marginBottom: spacing.m,
        borderWidth: 1,
        borderColor: colors.border,
    },
    cardHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'flex-start',
    },
    roomName: {
        fontSize: 16,
        fontWeight: 'bold',
        color: colors.text,
        marginBottom: 4,
    },
    date: {
        fontSize: 14,
        color: colors.textLight,
    },
    statusBadge: {
        paddingHorizontal: 8,
        paddingVertical: 4,
        borderRadius: 8,
    },
    statusText: {
        fontSize: 10,
        fontWeight: 'bold',
    },
    divider: {
        height: 1,
        backgroundColor: colors.border,
        marginVertical: spacing.m,
    },
    cardFooter: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
    },
    price: {
        fontSize: 18,
        fontWeight: 'bold',
        color: colors.primary,
    },
    cancelButton: {
        padding: 8,
    },
    cancelText: {
        color: colors.danger,
        fontSize: 14,
        fontWeight: '600',
    },
    empty: {
        alignItems: 'center',
        marginTop: spacing.xxl,
    },
    emptyText: {
        ...typography.body,
        color: colors.textLight,
        marginTop: spacing.m,
    },
    linkText: {
        ...typography.body,
        color: colors.primary,
        fontWeight: 'bold',
        marginTop: spacing.s,
    },
});

export default BookingsScreen;
