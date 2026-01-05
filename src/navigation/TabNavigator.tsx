import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { TabParamList } from '../types/navigation';
import HomeScreen from '../screens/Home/HomeScreen';
import BookingsScreen from '../screens/Booking/BookingsScreen';
import ProfileScreen from '../screens/Profile/ProfileScreen';
import RoomListScreen from '../screens/Room/RoomListScreen';
import { colors } from '../theme/colors';

// Since we don't have vector icons installed/linked yet in standard managed workflow without expo-font load sometimes, 
// using simple Text or waiting for icons. 
// However, Expo usually handles Ionicons out of the box. I'll code it defensively or use simple emojis for now to ensure it runs immediately.
// Better: Use @expo/vector-icons which is standard in Expo.
import { Ionicons } from '@expo/vector-icons';

const Tab = createBottomTabNavigator<TabParamList>();

export const TabNavigator = () => {
    return (
        <Tab.Navigator
            screenOptions={({ route }) => ({
                headerShown: false,
                tabBarActiveTintColor: colors.primary,
                tabBarInactiveTintColor: colors.textLight,
                tabBarStyle: { borderTopColor: colors.border },
                tabBarIcon: ({ focused, color, size }) => {
                    let iconName: keyof typeof Ionicons.glyphMap;

                    if (route.name === 'Home') {
                        iconName = focused ? 'home' : 'home-outline';
                    } else if (route.name === 'Explore') {
                        iconName = focused ? 'search' : 'search-outline';
                    } else if (route.name === 'Bookings') {
                        iconName = focused ? 'calendar' : 'calendar-outline';
                    } else {
                        iconName = focused ? 'person' : 'person-outline';
                    }

                    return <Ionicons name={iconName} size={size} color={color} />;
                },
            })}
        >
            <Tab.Screen name="Home" component={HomeScreen} />
            <Tab.Screen name="Explore" component={RoomListScreen} />
            <Tab.Screen name="Bookings" component={BookingsScreen} />
            <Tab.Screen name="Profile" component={ProfileScreen} />
        </Tab.Navigator>
    );
};
