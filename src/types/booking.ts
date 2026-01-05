export interface Booking {
    id: string;
    userId: string;
    roomId: string;
    roomName: string;
    roomImage: string;
    checkInDate: string; // ISO Date string
    checkOutDate: string; // ISO Date string
    guests: number;
    totalPrice: number;
    status: 'confirmed' | 'pending' | 'cancelled' | 'completed';
}
