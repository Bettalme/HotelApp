export interface Room {
    id: string;
    name: string;
    type: 'Single' | 'Double' | 'Suite' | 'Deluxe' | 'Villa' | 'Standard' | 'Penthouse';
    price: number;
    rating: number;
    reviewsCount: number;
    image: string;
    description: string;
    amenities: string[];
    maxGuests: number;
}

export type RoomFilters = {
    type?: Room['type'];
    minPrice?: number;
    maxPrice?: number;
};
