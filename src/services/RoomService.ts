import { db } from '../config/firebase';
import { collection, getDocs, doc, getDoc, query, where, writeBatch } from 'firebase/firestore';
import { Room } from '../types/room';

const ROOMS_COLLECTION = 'rooms';

// Mock data for seeding
const MOCK_ROOMS: Room[] = [
    {
        id: '1',
        name: 'Deluxe Ocean View',
        type: 'Suite',
        price: 250,
        rating: 4.8,
        reviewsCount: 124,
        image: 'https://images.unsplash.com/photo-1611892440504-42a792e24d32?q=80&w=1000&auto=format&fit=crop',
        description: 'Experience luxury with a breathtaking ocean view. This suite features a king-size bed, private balcony, and spa-inspired bathroom.',
        amenities: ['Wifi', 'AC', 'Pool Access', 'Smart TV', 'Mini Bar'],
        maxGuests: 2,
    },
    {
        id: '2',
        name: 'Executive City Suite',
        type: 'Suite',
        price: 400,
        rating: 4.9,
        reviewsCount: 89,
        image: 'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?q=80&w=1000&auto=format&fit=crop',
        description: 'Perfect for business travelers, this suite offers a dedicated workspace, high-speed internet, and access to the executive lounge.',
        amenities: ['Wifi', 'AC', 'Workspace', 'Gym Access', 'Breakfast'],
        maxGuests: 2,
    },
    {
        id: '3',
        name: 'Family Garden Villa',
        type: 'Villa',
        price: 180,
        rating: 4.7,
        reviewsCount: 205,
        image: 'https://images.unsplash.com/photo-1596394516093-501ba68a0ba6?q=80&w=1000&auto=format&fit=crop',
        description: 'A spacious villa surrounded by lush gardens. Ideal for families, featuring 2 bedrooms, a kitchenette, and a private patio.',
        amenities: ['Wifi', 'AC', 'Kitchenette', 'Kids Club', 'Parking'],
        maxGuests: 4,
    },
    {
        id: '4',
        name: 'Cozy Double Room',
        type: 'Standard',
        price: 120,
        rating: 4.5,
        reviewsCount: 310,
        image: 'https://images.unsplash.com/photo-1618773928121-c32242e63f39?q=80&w=1000&auto=format&fit=crop',
        description: 'Comfortable and affordable, this room provides all the essentials for a pleasant stay in the heart of the city.',
        amenities: ['Wifi', 'TV', 'Coffee Maker', 'Shower'],
        maxGuests: 2,
    },
    {
        id: '5',
        name: 'Metropolitan Penthouse',
        type: 'Penthouse',
        price: 850,
        rating: 5.0,
        reviewsCount: 42,
        image: 'https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?q=80&w=1000&auto=format&fit=crop',
        description: 'The ultimate luxury experience. Top floor penthouse with panoramic city views, private jacuzzi, and butler service.',
        amenities: ['Wifi', 'AC', 'Jacuzzi', 'Butler', 'Private Elevator'],
        maxGuests: 6,
    }
];

export const RoomService = {
    getAllRooms: async (): Promise<Room[]> => {
        try {
            const querySnapshot = await getDocs(collection(db, ROOMS_COLLECTION));
            return querySnapshot.docs.map((doc: any) => ({ id: doc.id, ...doc.data() } as Room));
        } catch (error) {
            console.error("Error fetching rooms:", error);
            return [];
        }
    },

    getRoomById: async (id: string): Promise<Room | null> => {
        try {
            const docRef = doc(db, ROOMS_COLLECTION, id);
            const docSnap = await getDoc(docRef);
            if (docSnap.exists()) {
                return { id: docSnap.id, ...docSnap.data() } as Room;
            }
            return null;
        } catch (error) {
            console.error("Error fetching room:", error);
            return null;
        }
    },

    getFeaturedRooms: async (): Promise<Room[]> => {
        try {
            // For simplicity, just return top 3 rooms as featured, or filter if we had a field
            // Real implementation: const q = query(collection(db, ROOMS_COLLECTION), where("featured", "==", true));
            const allRooms = await RoomService.getAllRooms();
            return allRooms.slice(0, 3);
        } catch (error) {
            return [];
        }
    },

    seedRooms: async () => {
        const batch = writeBatch(db);
        MOCK_ROOMS.forEach(room => {
            const docRef = doc(db, ROOMS_COLLECTION, room.id); // Use specific IDs
            batch.set(docRef, room);
        });
        await batch.commit();
        console.log('Seeding complete');
    }
};
