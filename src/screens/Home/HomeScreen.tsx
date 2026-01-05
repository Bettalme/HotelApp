import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Image, Dimensions, ActivityIndicator, RefreshControl } from 'react-native';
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
    const [allRooms, setAllRooms] = useState<Room[]>([]);
    const [loading, setLoading] = useState(true);
    const [refreshing, setRefreshing] = useState(false);
    const [activeFilter, setActiveFilter] = useState<string>('All');

    useEffect(() => {
        loadData();
    }, []);

    const loadData = async () => {
        setLoading(true);
        const rooms = await RoomService.getAllRooms();
        setAllRooms(rooms);
        setLoading(false);
    };

    const onRefresh = async () => {
        setRefreshing(true);
        await loadData();
        setRefreshing(false);
    };

    const handleRoomPress = (roomId: string) => {
        navigation.navigate('RoomDetails', { roomId });
    };

    const categories = ['All', 'Suite', 'Villa', 'Penthouse', 'Standard'];

    const filteredRooms = activeFilter === 'All'
        ? allRooms
        : allRooms.filter(room => room.type === activeFilter);

    return (
        <SafeAreaView style={styles.container}>
            {/* Fixed Header */}
            <View style={styles.fixedHeader}>
                <View style={styles.header}>
                    <View>
                        <Text style={styles.greeting}>Hello, {user?.name.split(' ')[0]}</Text>
                        <Text style={styles.subtitle}>Find your perfect stay</Text>
                    </View>
                    <View style={styles.avatarPlaceholder}>
                        <Text style={styles.avatarText}>{user?.name[0]}</Text>
                    </View>
                </View>

                {/* Search Bar */}
                <View style={styles.searchBar}>
                    <Ionicons name="search" size={20} color={colors.textLight} style={{ marginRight: 8 }} />
                    <Text style={styles.searchText}>Search rooms, suites...</Text>
                </View>

                {/* Categories */}
                <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.categories}>
                    {categories.map((cat) => (
                        <TouchableOpacity
                            key={cat}
                            style={[styles.categoryChip, activeFilter === cat && styles.activeCategory]}
                            onPress={() => setActiveFilter(cat)}
                        >
                            <Text style={[styles.categoryText, activeFilter === cat && styles.activeCategoryText]}>{cat}</Text>
                        </TouchableOpacity>
                    ))}
                </ScrollView>
            </View>

            {/* Scrollable Content */}
            <ScrollView
                contentContainerStyle={styles.scrollContent}
                showsVerticalScrollIndicator={false}
                refreshControl={
                    <RefreshControl
                        refreshing={refreshing}
                        onRefresh={onRefresh}
                        tintColor={colors.primary}
                        colors={[colors.primary]}
                    />
                }
            >
                {/* Rooms Section */}
                <Text style={styles.sectionTitle}>
                    {activeFilter === 'All' ? 'All Rooms' : `${activeFilter} Rooms`}
                </Text>

                {loading ? (
                    <ActivityIndicator size="large" color={colors.primary} style={{ marginTop: spacing.xl }} />
                ) : filteredRooms.length === 0 ? (
                    <View style={styles.emptyState}>
                        <Text style={styles.emptyText}>No rooms found in this category</Text>
                    </View>
                ) : (
                    <View style={styles.roomList}>
                        {filteredRooms.map((room) => (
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
    fixedHeader: {
        backgroundColor: colors.background,
        paddingHorizontal: spacing.m,
        paddingBottom: spacing.s,
        borderBottomWidth: 1,
        borderBottomColor: colors.border,
    },
    scrollContent: {
        padding: spacing.m,
        paddingTop: spacing.s,
    },
    header: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: spacing.m,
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
        marginBottom: spacing.m,
        borderWidth: 1,
        borderColor: colors.border,
    },
    searchText: {
        color: colors.textLight,
    },
    categories: {
        marginBottom: spacing.s,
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
    emptyState: {
        padding: spacing.xl,
        alignItems: 'center',
    },
    emptyText: {
        ...typography.body,
        color: colors.textLight,
    },
});

export default HomeScreen;
