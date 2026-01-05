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

type Typography = {
    h1: TextStyle;
    h2: TextStyle;
    h3: TextStyle;
    body: TextStyle;
    caption: TextStyle;
};

export const typography: Typography = {
    h1: { fontSize: 32, fontWeight: 'bold', color: colors.text },
    h2: { fontSize: 24, fontWeight: 'bold', color: colors.text },
    h3: { fontSize: 20, fontWeight: '600', color: colors.text },
    body: { fontSize: 16, color: colors.text },
    caption: { fontSize: 14, color: colors.textLight },
};
