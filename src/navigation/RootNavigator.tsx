import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { RootStackParamList } from '../types/navigation';
import { AuthNavigator } from './AuthNavigator';
import { TabNavigator } from './TabNavigator';
import RoomDetailsScreen from '../screens/Room/RoomDetailsScreen';
import BookingFormScreen from '../screens/Booking/BookingFormScreen';
import { useAuth } from '../context/AuthContext';
import { View, ActivityIndicator } from 'react-native';
import { colors } from '../theme/colors';

export const RootNavigator = () => {
    const { user, isLoading } = useAuth();

    if (isLoading) {
        return (
            <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: colors.background }}>
                <ActivityIndicator size="large" color={colors.primary} />
            </View>
        );
    }

    return (
        <NavigationContainer>
            {user ? <MainStack /> : <AuthNavigator />}
        </NavigationContainer>
    );
};

const Stack = createNativeStackNavigator<RootStackParamList>();

const MainStack = () => {
    return (
        <Stack.Navigator screenOptions={{ headerShown: false }}>
            <Stack.Screen name="Main" component={TabNavigator} />
            <Stack.Screen name="RoomDetails" component={RoomDetailsScreen} options={{ presentation: 'modal' }} />
            <Stack.Screen name="BookingForm" component={BookingFormScreen} options={{ presentation: 'modal' }} />
        </Stack.Navigator>
    )
}
