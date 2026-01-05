import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Image, Dimensions } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { colors, spacing, typography } from '../../theme/colors';
import { useAuth } from '../../context/AuthContext';

const { width } = Dimensions.get('window');

const HomeScreen = () => {
    const { user } = useAuth();

    const featuredRooms = [
        { id: 1, name: 'Deluxe Ocean View', price: '$250', image: 'https://images.unsplash.com/photo-1611892440504-42a792e24d32?q=80&w=1000&auto=format&fit=crop' },
        { id: 2, name: 'Executive Suite', price: '$400', image: 'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?q=80&w=1000&auto=format&fit=crop' },
        { id: 3, name: 'Family Garden', price: '$180', image: 'https://images.unsplash.com/photo-1596394516093-501ba68a0ba6?q=80&w=1000&auto=format&fit=crop' },
    ];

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
                <View style={styles.roomList}>
                    {featuredRooms.map((room) => (
                        <TouchableOpacity key={room.id} style={styles.card}>
                            <Image source={{ uri: room.image }} style={styles.cardImage} />
                            <View style={styles.cardContent}>
                                <View style={styles.cardHeader}>
                                    <Text style={styles.roomName}>{room.name}</Text>
                                    <Text style={styles.roomPrice}>{room.price}<Text style={styles.perNight}>/night</Text></Text>
                                </View>
                                <Text style={styles.rating}>⭐ 4.8 (120 reviews)</Text>
                            </View>
                        </TouchableOpacity>
                    ))}
                </View>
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
    card: {
        backgroundColor: colors.card,
        borderRadius: 16,
        overflow: 'hidden',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.1,
        shadowRadius: 12,
        elevation: 5,
        marginBottom: spacing.s,
    },
    cardImage: {
        width: '100%',
        height: 200,
    },
    cardContent: {
        padding: spacing.m,
    },
    cardHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: spacing.xs,
    },
    roomName: {
        fontSize: 18,
        fontWeight: 'bold',
        color: colors.text,
    },
    roomPrice: {
        fontSize: 18,
        fontWeight: 'bold',
        color: colors.secondary,
    },
    perNight: {
        fontSize: 14,
        color: colors.textLight,
        fontWeight: 'normal',
    },
    rating: {
        color: colors.textLight,
        fontSize: 14,
    },
});

export default HomeScreen;
