import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Image, Dimensions, ActivityIndicator } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import { BottomTabNavigationProp } from '@react-navigation/bottom-tabs';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { CompositeNavigationProp } from '@react-navigation/native';
import { TabParamList, RootStackParamList } from '../../types/navigation';
import { colors, spacing, typography } from '../../theme/colors';
import { useAuth } from '../../context/AuthContext';
import { RoomService } from '../../services/RoomService';
import { Room } from '../../types/room';
import RoomCard from '../../components/RoomCard';
import { Ionicons } from '@expo/vector-icons';

type HomeScreenNavigationProp = CompositeNavigationProp<
    BottomTabNavigationProp<TabParamList, 'Home'>,
    NativeStackNavigationProp<RootStackParamList>
>;

const HomeScreen = () => {
    const { user } = useAuth();
    const navigation = useNavigation<HomeScreenNavigationProp>();
    const [featuredRooms, setFeaturedRooms] = useState<Room[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        loadData();
    }, []);

    const loadData = async () => {
        setLoading(true);
        const rooms = await RoomService.getFeaturedRooms();
        setFeaturedRooms(rooms);
        setLoading(false);
    };

    const handleRoomPress = (roomId: string) => {
        navigation.navigate('RoomDetails', { roomId });
    };

    return (
        <SafeAreaView style={styles.container}>
            <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
                {/* Header */}
                <View style={styles.header}>
                    <View>
                        <Text style={styles.greeting}>Hello, {user?.name.split(' ')[0]}</Text>
                        <Text style={styles.subtitle}>Find your perfect stay</Text>
                    </View>
                    <View style={styles.avatarPlaceholder}>
                        <Text style={styles.avatarText}>{user?.name[0]}</Text>
                    </View>
                </View>

                {/* Search Bar Placeholder */}
                <View style={styles.searchBar}>
                    <Ionicons name="search" size={20} color={colors.textLight} style={{ marginRight: 8 }} />
                    <Text style={styles.searchText}>Search rooms, suites...</Text>
                </View>

                {/* Categories */}
                <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.categories}>
                    {['All', 'Popular', 'Trending', 'Luxury'].map((cat, index) => (
                        <TouchableOpacity key={cat} style={[styles.categoryChip, index === 0 && styles.activeCategory]}>
                            <Text style={[styles.categoryText, index === 0 && styles.activeCategoryText]}>{cat}</Text>
                        </TouchableOpacity>
                    ))}
                </ScrollView>

                {/* Featured Section */}
                <Text style={styles.sectionTitle}>Featured Rooms</Text>

                {loading ? (
                    <ActivityIndicator size="small" color={colors.primary} />
                ) : (
                    <View style={styles.roomList}>
                        {featuredRooms.map((room) => (
                            <RoomCard
                                key={room.id}
                                room={room}
                                onPress={() => handleRoomPress(room.id)}
                            />
                        ))}
                    </View>
                )}
            </ScrollView>
        </SafeAreaView>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: colors.background,
    },
    scrollContent: {
        padding: spacing.m,
    },
    header: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: spacing.l,
    },
    greeting: {
        ...typography.h2,
        color: colors.primary,
    },
    subtitle: {
        ...typography.body,
        color: colors.textLight,
    },
    avatarPlaceholder: {
        width: 40,
        height: 40,
        borderRadius: 20,
        backgroundColor: colors.secondary,
        alignItems: 'center',
        justifyContent: 'center',
    },
    avatarText: {
        color: '#fff',
        fontWeight: 'bold',
        fontSize: 18,
    },
    searchBar: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: colors.card,
        padding: spacing.m,
        borderRadius: 12,
        marginBottom: spacing.l,
        borderWidth: 1,
        borderColor: colors.border,
    },
    searchText: {
        color: colors.textLight,
    },
    categories: {
        marginBottom: spacing.l,
    },
    categoryChip: {
        paddingHorizontal: spacing.l,
        paddingVertical: spacing.s,
        borderRadius: 20,
        backgroundColor: colors.card,
        marginRight: spacing.s,
        borderWidth: 1,
        borderColor: colors.border,
    },
    activeCategory: {
        backgroundColor: colors.primary,
        borderColor: colors.primary,
    },
    categoryText: {
        color: colors.textLight,
        fontWeight: '600',
    },
    activeCategoryText: {
        color: '#fff',
    },
    sectionTitle: {
        ...typography.h3,
        marginBottom: spacing.m,
    },
    roomList: {
        gap: spacing.m,
    },
});

export default HomeScreen;
