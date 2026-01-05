import { NavigatorScreenParams } from '@react-navigation/native';

export type AuthStackParamList = {
    Login: undefined;
    Register: undefined;
};

export type TabParamList = {
    Home: undefined;
    Explore: undefined;
    Bookings: undefined;
    Profile: undefined;
};

export type RootStackParamList = {
    Auth: NavigatorScreenParams<AuthStackParamList>;
    Main: NavigatorScreenParams<TabParamList>;
    RoomDetails: { roomId: string };
    BookingForm: { roomId: string };
};
