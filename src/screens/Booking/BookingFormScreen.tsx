import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, TextInput, Alert, Platform, ScrollView } from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { RootStackParamList } from '../../types/navigation';
import { RoomService } from '../../services/RoomService';
import { BookingService } from '../../services/BookingService';
import { Room } from '../../types/room';
import { useAuth } from '../../context/AuthContext';
import { colors, spacing, typography } from '../../theme/colors';
import DateTimePicker from '@react-native-community/datetimepicker';
import { Ionicons } from '@expo/vector-icons';
import { responsive } from '../../utils/responsive';

type Props = NativeStackScreenProps<RootStackParamList, 'BookingForm'>;

const BookingFormScreen = ({ route, navigation }: Props) => {
    const { roomId } = route.params;
    const { user } = useAuth();
    const [room, setRoom] = useState<Room | null>(null);

    const [checkIn, setCheckIn] = useState(new Date());
    const [checkOut, setCheckOut] = useState(new Date(Date.now() + 86400000)); // +1 day
    const [guests, setGuests] = useState(1);
    const [loading, setLoading] = useState(false);
    const [showCheckIn, setShowCheckIn] = useState(false);
    const [showCheckOut, setShowCheckOut] = useState(false);

    // Load Room Data
    React.useEffect(() => {
        RoomService.getRoomById(roomId).then(data => {
            if (data) setRoom(data);
        });
    }, [roomId]);

    const calculateTotal = () => {
        if (!room) return 0;
        const diffTime = Math.abs(checkOut.getTime() - checkIn.getTime());
        const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
        return (diffDays > 0 ? diffDays : 1) * room.price;
    };

    const handleBooking = async () => {
        if (!room || !user) return;

        setLoading(true);
        try {
            await BookingService.createBooking({
                userId: user.id,
                roomId: room.id,
                roomName: room.name,
                roomImage: room.image,
                checkInDate: checkIn.toISOString().split('T')[0],
                checkOutDate: checkOut.toISOString().split('T')[0],
                guests,
                totalPrice: calculateTotal(),
            });

            Alert.alert('Success', 'Your booking has been confirmed!', [
                { text: 'View My Bookings', onPress: () => navigation.navigate('Main', { screen: 'Bookings' }) }
            ]);
        } catch (error) {
            Alert.alert('Error', 'Failed to create booking.');
        } finally {
            setLoading(false);
        }
    };

    const onChangeCheckIn = (event: any, selectedDate?: Date) => {
        setShowCheckIn(Platform.OS === 'ios');
        if (selectedDate) {
            setCheckIn(selectedDate);
            if (selectedDate >= checkOut) {
                setCheckOut(new Date(selectedDate.getTime() + 86400000));
            }
        }
    };

    const onChangeCheckOut = (event: any, selectedDate?: Date) => {
        setShowCheckOut(Platform.OS === 'ios');
        if (selectedDate) setCheckOut(selectedDate);
    };

    if (!room) return null;

    return (
        <View style={styles.container}>
            <View style={styles.header}>
                <TouchableOpacity onPress={() => navigation.goBack()}>
                    <Ionicons name="close" size={24} color={colors.text} />
                </TouchableOpacity>
                <Text style={styles.headerTitle}>Confirm Booking</Text>
                <View style={{ width: 24 }} />
            </View>

            <ScrollView contentContainerStyle={styles.content}>
                {/* Room Summary */}
                <View style={styles.summaryCard}>
                    <Text style={styles.roomName}>{room.name}</Text>
                    <Text style={styles.roomPrice}>${room.price}<Text style={styles.perNight}>/night</Text></Text>
                </View>

                {/* Date Selection */}
                <Text style={styles.sectionTitle}>Dates</Text>
                <View style={styles.dateContainer}>
                    <View style={styles.datePicker}>
                        <Text style={styles.label}>Check-in</Text>
                        <TouchableOpacity onPress={() => setShowCheckIn(true)} style={styles.dateButton}>
                            <Text style={styles.dateText}>{checkIn.toLocaleDateString()}</Text>
                        </TouchableOpacity>
                        {showCheckIn && (
                            <DateTimePicker
                                value={checkIn}
                                mode="date"
                                display="default"
                                onChange={onChangeCheckIn}
                                minimumDate={new Date()}
                            />
                        )}
                    </View>

                    <View style={styles.datePicker}>
                        <Text style={styles.label}>Check-out</Text>
                        <TouchableOpacity onPress={() => setShowCheckOut(true)} style={styles.dateButton}>
                            <Text style={styles.dateText}>{checkOut.toLocaleDateString()}</Text>
                        </TouchableOpacity>
                        {showCheckOut && (
                            <DateTimePicker
                                value={checkOut}
                                mode="date"
                                display="default"
                                onChange={onChangeCheckOut}
                                minimumDate={new Date(checkIn.getTime() + 86400000)}
                            />
                        )}
                    </View>
                </View>

                {/* Guests */}
                <Text style={styles.sectionTitle}>Guests</Text>
                <View style={styles.guestContainer}>
                    <TouchableOpacity
                        style={styles.guestButton}
                        onPress={() => setGuests(Math.max(1, guests - 1))}
                    >
                        <Ionicons name="remove" size={24} color={colors.primary} />
                    </TouchableOpacity>
                    <Text style={styles.guestCount}>{guests}</Text>
                    <TouchableOpacity
                        style={styles.guestButton}
                        onPress={() => setGuests(Math.min(room.maxGuests, guests + 1))}
                    >
                        <Ionicons name="add" size={24} color={colors.primary} />
                    </TouchableOpacity>
                </View>

                {/* Total Price */}
                <View style={styles.divider} />
                <View style={styles.totalRow}>
                    <Text style={styles.totalLabel}>Total Price</Text>
                    <Text style={styles.totalValue}>${calculateTotal()}</Text>
                </View>

            </ScrollView>

            <View style={styles.footer}>
                <TouchableOpacity style={styles.confirmButton} onPress={handleBooking} disabled={loading}>
                    <Text style={styles.confirmButtonText}>{loading ? 'Processing...' : 'Confirm & Pay'}</Text>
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
    header: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        padding: spacing.m,
        paddingTop: Platform.OS === 'android' ? spacing.xl : spacing.m,
        borderBottomWidth: 1,
        borderBottomColor: colors.border,
        backgroundColor: colors.card,
    },
    headerTitle: {
        fontSize: 18,
        fontWeight: 'bold',
        color: colors.text,
    },
    content: {
        padding: spacing.l,
    },
    summaryCard: {
        backgroundColor: colors.card,
        padding: spacing.m,
        borderRadius: 12,
        marginBottom: spacing.l,
        borderWidth: 1,
        borderColor: colors.border,
    },
    roomName: {
        ...typography.h3,
        marginBottom: spacing.xs,
    },
    roomPrice: {
        fontSize: 16,
        color: colors.secondary,
        fontWeight: 'bold',
    },
    perNight: {
        color: colors.textLight,
        fontWeight: 'normal',
    },
    sectionTitle: {
        ...typography.body,
        fontWeight: 'bold',
        marginBottom: spacing.s,
        marginTop: spacing.m,
    },
    dateContainer: {
        flexDirection: 'row',
        gap: spacing.m,
    },
    datePicker: {
        flex: 1,
    },
    label: {
        fontSize: 12,
        color: colors.textLight,
        marginBottom: 4,
    },
    dateButton: {
        backgroundColor: colors.card,
        padding: spacing.m,
        borderRadius: 8,
        borderWidth: 1,
        borderColor: colors.border,
        alignItems: 'center',
    },
    dateText: {
        fontWeight: '600',
        color: colors.text,
    },
    guestContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        gap: spacing.l,
        backgroundColor: colors.card,
        padding: spacing.m,
        borderRadius: 12,
        borderWidth: 1,
        borderColor: colors.border,
    },
    guestButton: {
        padding: spacing.s,
        backgroundColor: colors.background,
        borderRadius: 20,
    },
    guestCount: {
        fontSize: 20,
        fontWeight: 'bold',
        color: colors.text,
    },
    divider: {
        height: 1,
        backgroundColor: colors.border,
        marginVertical: spacing.xl,
    },
    totalRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
    },
    totalLabel: {
        ...typography.h2,
    },
    totalValue: {
        ...typography.h1,
        color: colors.primary,
    },
    footer: {
        padding: spacing.l,
        backgroundColor: colors.card,
        borderTopWidth: 1,
        borderTopColor: colors.border,
    },
    confirmButton: {
        backgroundColor: colors.primary,
        padding: spacing.m,
        borderRadius: 12,
        alignItems: 'center',
    },
    confirmButtonText: {
        color: '#fff',
        fontWeight: 'bold',
        fontSize: 18,
    },
});

export default BookingFormScreen;
