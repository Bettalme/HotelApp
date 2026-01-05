import { Room } from '../types/room';

// Mock Data
const MOCK_ROOMS: Room[] = [
    {
        id: '1',
        name: 'Deluxe Ocean View',
        type: 'Deluxe',
        price: 250,
        rating: 4.8,
        reviewsCount: 120,
        image: 'https://images.unsplash.com/photo-1611892440504-42a792e24d32?q=80&w=1000&auto=format&fit=crop',
        description: 'Wake up to the sound of waves in this spacious deluxe room featuring a private balcony with panoramic ocean views.',
        amenities: ['Wifi', 'AC', 'TV', 'Minibar', 'Balcony', 'Room Service'],
        maxGuests: 2,
    },
    {
        id: '2',
        name: 'Executive Suite',
        type: 'Suite',
        price: 400,
        rating: 4.9,
        reviewsCount: 85,
        image: 'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?q=80&w=1000&auto=format&fit=crop',
        description: 'Experience luxury in our Executive Suite. Includes a separate living area, premium bedding, and access to the executive lounge.',
        amenities: ['Wifi', 'AC', 'TV', 'Minibar', 'Kitchenette', 'Workspace', 'Gym Access'],
        maxGuests: 4,
    },
    {
        id: '3',
        name: 'Family Garden View',
        type: 'Double',
        price: 180,
        rating: 4.5,
        reviewsCount: 200,
        image: 'https://images.unsplash.com/photo-1596394516093-501ba68a0ba6?q=80&w=1000&auto=format&fit=crop',
        description: 'Perfect for families, this room offers direct access to the garden and pool area. Spacious and comfortable.',
        amenities: ['Wifi', 'AC', 'TV', 'Pool Access', 'Kids Area'],
        maxGuests: 4,
    },
    {
        id: '4',
        name: 'Cozy Single Room',
        type: 'Single',
        price: 100,
        rating: 4.2,
        reviewsCount: 50,
        image: 'https://images.unsplash.com/photo-1631049307264-da0ec9d70304?q=80&w=1000&auto=format&fit=crop',
        description: 'A compact and cozy room perfect for solo travelers. Includes all essential amenities for a comfortable stay.',
        amenities: ['Wifi', 'AC', 'TV'],
        maxGuests: 1,
    },
    {
        id: '5',
        name: 'Presidential Penthouse',
        type: 'Suite',
        price: 1200,
        rating: 5.0,
        reviewsCount: 12,
        image: 'https://images.unsplash.com/photo-1578683010236-d716f9a3f461?q=80&w=1000&auto=format&fit=crop',
        description: 'The ultimate luxury experience. Top floor penthouse with private terrace, jacuzzi, and butler service.',
        amenities: ['Wifi', 'AC', 'TV', 'Jacuzzi', 'Butler', 'Private Terrace', 'Bar'],
        maxGuests: 6,
    },
];

export const RoomService = {
    getAllRooms: async (): Promise<Room[]> => {
        // Simulate API delay
        await new Promise(resolve => setTimeout(resolve, 800));
        return MOCK_ROOMS;
    },

    getRoomById: async (id: string): Promise<Room | undefined> => {
        await new Promise(resolve => setTimeout(resolve, 500));
        return MOCK_ROOMS.find(room => room.id === id);
    },

    getFeaturedRooms: async (): Promise<Room[]> => {
        await new Promise(resolve => setTimeout(resolve, 600));
        return MOCK_ROOMS.slice(0, 3);
    }
};
