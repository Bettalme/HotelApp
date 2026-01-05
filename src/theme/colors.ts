import { TextStyle } from 'react-native';

export const colors = {
    primary: '#1A2B49', // Deep Blue
    secondary: '#D4A373', // Gold/Beige
    background: '#F8F9FA', // Clean White-ish
    card: '#FFFFFF',
    text: '#343A40',
    textLight: '#6C757D',
    accent: '#E76F51',
    success: '#2A9D8F',
    danger: '#E63946',
    border: '#DEE2E6',
};

export const spacing = {
    xs: 4,
    s: 8,
    m: 16,
    l: 24,
    xl: 32,
    xxl: 48,
};

export const typography: {
    h1: TextStyle;
    h2: TextStyle;
    h3: TextStyle;
    body: TextStyle;
    caption: TextStyle;
} = {
    h1: {
        fontSize: 32,
        fontWeight: '700',
        color: colors.text,
    },
    h2: {
        fontSize: 24,
        fontWeight: '600',
        color: colors.text,
    },
    h3: {
        fontSize: 18,
        fontWeight: '600',
        color: colors.text,
    },
    body: {
        fontSize: 16,
        fontWeight: '400',
        color: colors.text,
    },
    caption: {
        fontSize: 14,
        fontWeight: '400',
        color: colors.textLight,
    },
};

export const shadows = {
    small: {
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
        elevation: 2,
    },
    medium: {
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.15,
        shadowRadius: 8,
        elevation: 4,
    },
    large: {
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 8 },
        shadowOpacity: 0.2,
        shadowRadius: 16,
        elevation: 8,
    },
};

export const borderRadius = {
    small: 8,
    medium: 12,
    large: 16,
    xl: 24,
};

export const animations = {
    fast: 200,
    normal: 300,
    slow: 500,
};
