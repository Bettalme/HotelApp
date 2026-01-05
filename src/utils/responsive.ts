import { Dimensions, PixelRatio } from 'react-native';

const { width: SCREEN_WIDTH, height: SCREEN_HEIGHT } = Dimensions.get('window');

// Screen size breakpoints
export const BREAKPOINTS = {
    small: 375,   // iPhone SE, small phones
    medium: 414,  // iPhone 11 Pro Max, standard phones
    large: 768,   // iPad Mini, small tablets
    xlarge: 1024, // iPad Pro, large tablets
};

// Check device type
export const isSmallDevice = SCREEN_WIDTH < BREAKPOINTS.medium;
export const isTablet = SCREEN_WIDTH >= BREAKPOINTS.large;

// Responsive width/height based on screen size
export const wp = (percentage: number): number => {
    return (SCREEN_WIDTH * percentage) / 100;
};

export const hp = (percentage: number): number => {
    return (SCREEN_HEIGHT * percentage) / 100;
};

// Scale font size based on screen width
export const scaleFontSize = (size: number): number => {
    const scale = SCREEN_WIDTH / BREAKPOINTS.medium;
    const newSize = size * scale;
    return Math.round(PixelRatio.roundToNearestPixel(newSize));
};

// Responsive spacing
export const getResponsiveSpacing = (baseSize: number): number => {
    if (isTablet) {
        return baseSize * 1.5;
    }
    if (isSmallDevice) {
        return baseSize * 0.85;
    }
    return baseSize;
};

// Get number of columns for grid layouts
export const getGridColumns = (): number => {
    if (isTablet) return 3;
    if (SCREEN_WIDTH >= BREAKPOINTS.medium) return 2;
    return 1;
};

// Minimum touch target size (44x44 recommended by Apple)
export const MIN_TOUCH_TARGET = 44;

export const responsive = {
    wp,
    hp,
    scaleFontSize,
    getResponsiveSpacing,
    getGridColumns,
    isSmallDevice,
    isTablet,
    SCREEN_WIDTH,
    SCREEN_HEIGHT,
    MIN_TOUCH_TARGET,
};
