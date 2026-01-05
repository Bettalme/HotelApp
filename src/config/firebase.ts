import { initializeApp } from "firebase/app";
// @ts-ignore: getReactNativePersistence might not be in generic types but exists in RN build
import { initializeAuth, getReactNativePersistence } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
import ReactNativeAsyncStorage from '@react-native-async-storage/async-storage';

const firebaseConfig = {
    apiKey: "AIzaSyBtCWsLJIww_58wDTrzEgy__OVr2OZqWEU",
    authDomain: "hotelapp-d073a.firebaseapp.com",
    projectId: "hotelapp-d073a",
    storageBucket: "hotelapp-d073a.firebasestorage.app",
    messagingSenderId: "401707214542",
    appId: "1:401707214542:web:420cf68597eafdfc9c529f",
    measurementId: "G-9ML98SZX25"
};

const app = initializeApp(firebaseConfig);

// Initialize Auth with AsyncStorage persistence
const auth = initializeAuth(app, {
    persistence: getReactNativePersistence(ReactNativeAsyncStorage)
});

const db = getFirestore(app);

export { auth, db };
