import { Booking } from '../types/booking';

let MOCK_BOOKINGS: Booking[] = [
    {
        id: '101',
        userId: '1',
        roomId: '1',
        roomName: 'Deluxe Ocean View',
        roomImage: 'https://images.unsplash.com/photo-1611892440504-42a792e24d32?q=80&w=1000&auto=format&fit=crop',
        checkInDate: '2023-10-15',
        checkOutDate: '2023-10-20',
        guests: 2,
        totalPrice: 1250,
        status: 'completed',
    },
    {
        id: '102',
        userId: '1',
        roomId: '3',
        roomName: 'Family Garden View',
        roomImage: 'https://images.unsplash.com/photo-1596394516093-501ba68a0ba6?q=80&w=1000&auto=format&fit=crop',
        checkInDate: '2023-12-24',
        checkOutDate: '2023-12-28',
        guests: 4,
        totalPrice: 720,
        status: 'confirmed',
    }
];

export const BookingService = {
    getUserBookings: async (userId: string): Promise<Booking[]> => {
        await new Promise(resolve => setTimeout(resolve, 800));
        return MOCK_BOOKINGS.filter(b => b.userId === userId);
    },

    createBooking: async (booking: Omit<Booking, 'id' | 'status'>): Promise<Booking> => {
        await new Promise(resolve => setTimeout(resolve, 1500));
        const newBooking: Booking = {
            ...booking,
            id: Math.random().toString(36).substr(2, 9),
            status: 'confirmed',
        };
        MOCK_BOOKINGS.unshift(newBooking);
        return newBooking;
    },

    cancelBooking: async (bookingId: string): Promise<void> => {
        await new Promise(resolve => setTimeout(resolve, 1000));
        MOCK_BOOKINGS = MOCK_BOOKINGS.map(b =>
            b.id === bookingId ? { ...b, status: 'cancelled' } : b
        );
    }
};
