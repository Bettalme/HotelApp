import { db } from '../config/firebase';
import { collection, addDoc, query, where, getDocs, updateDoc, doc } from 'firebase/firestore';
import { Booking } from '../types/booking';

const BOOKINGS_COLLECTION = 'bookings';

export const BookingService = {
    getUserBookings: async (userId: string): Promise<Booking[]> => {
        try {
            const q = query(collection(db, BOOKINGS_COLLECTION), where("userId", "==", userId));
            const querySnapshot = await getDocs(q);
            return querySnapshot.docs.map((doc: any) => ({ id: doc.id, ...doc.data() } as Booking));
        } catch (error) {
            console.error("Error fetching bookings:", error);
            return [];
        }
    },

    createBooking: async (booking: Omit<Booking, 'id' | 'status'>): Promise<Booking> => {
        const bookingData = {
            ...booking,
            status: 'confirmed',
            createdAt: new Date().toISOString()
        };

        // Add to Firestore
        const docRef = await addDoc(collection(db, BOOKINGS_COLLECTION), bookingData);

        return { id: docRef.id, ...bookingData } as Booking;
    },

    cancelBooking: async (bookingId: string): Promise<void> => {
        const bookingRef = doc(db, BOOKINGS_COLLECTION, bookingId);
        await updateDoc(bookingRef, { status: 'cancelled' });
    }
};
