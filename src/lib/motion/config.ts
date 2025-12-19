// Motion configuration constants
// Physics-based values for anti-gravity feel

export const SPRING_CONFIG = {
    // Default spring for most animations
    default: {
        stiffness: 100,
        damping: 15,
        mass: 1,
    },
    // Snappy spring for UI elements
    snappy: {
        stiffness: 300,
        damping: 25,
        mass: 0.5,
    },
    // Slow, heavy spring for large elements
    heavy: {
        stiffness: 50,
        damping: 20,
        mass: 2,
    },
    // Bouncy spring for playful elements
    bouncy: {
        stiffness: 200,
        damping: 10,
        mass: 0.8,
    },
    // Gentle spring for subtle movements
    gentle: {
        stiffness: 60,
        damping: 20,
        mass: 1.5,
    },
} as const;

export const DURATION = {
    instant: 0.1,
    fast: 0.2,
    normal: 0.4,
    slow: 0.6,
    drift: 1.2,
    glacial: 2.0,
} as const;

export const EASING = {
    // Smooth deceleration
    outExpo: [0.16, 1, 0.3, 1] as const,
    // Quick start, smooth end
    outQuart: [0.25, 1, 0.5, 1] as const,
    // Symmetric acceleration/deceleration
    inOutCirc: [0.85, 0, 0.15, 1] as const,
    // Overshoot bounce
    elastic: [0.68, -0.55, 0.265, 1.55] as const,
    // Linear
    linear: [0, 0, 1, 1] as const,
} as const;

// Scroll behavior configuration
export const SCROLL_CONFIG = {
    // Lenis smooth scroll settings
    lenis: {
        duration: 1.2,
        easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        orientation: "vertical" as const,
        gestureOrientation: "vertical" as const,
        smoothWheel: true,
        wheelMultiplier: 1,
        touchMultiplier: 2,
        infinite: false,
    },
    // Parallax depth multipliers
    parallaxDepths: {
        far: 0.2,
        mid: 0.5,
        near: 0.8,
        foreground: 1.2,
    },
    // Gravity resistance (0 = no resistance, 1 = fully pinned)
    resistanceLevels: {
        light: 0.05,
        medium: 0.15,
        heavy: 0.3,
        anchored: 0.5,
    },
} as const;

// Cursor configuration
export const CURSOR_CONFIG = {
    size: 12,
    borderWidth: 1,
    magneticRadius: 100,
    magneticStrength: 0.3,
    trailDelay: 0.08,
    hoverScale: 2,
    clickScale: 0.8,
} as const;

// Animation variants for Framer Motion
export const FADE_IN = {
    hidden: { opacity: 0 },
    visible: {
        opacity: 1,
        transition: { duration: DURATION.normal, ease: EASING.outExpo },
    },
} as const;

export const SLIDE_UP = {
    hidden: { opacity: 0, y: 30 },
    visible: {
        opacity: 1,
        y: 0,
        transition: { duration: DURATION.slow, ease: EASING.outExpo },
    },
} as const;

export const SLIDE_IN_LEFT = {
    hidden: { opacity: 0, x: -50 },
    visible: {
        opacity: 1,
        x: 0,
        transition: { duration: DURATION.slow, ease: EASING.outExpo },
    },
} as const;

export const SLIDE_IN_RIGHT = {
    hidden: { opacity: 0, x: 50 },
    visible: {
        opacity: 1,
        x: 0,
        transition: { duration: DURATION.slow, ease: EASING.outExpo },
    },
} as const;

export const SCALE_IN = {
    hidden: { opacity: 0, scale: 0.9 },
    visible: {
        opacity: 1,
        scale: 1,
        transition: { duration: DURATION.normal, ease: EASING.outExpo },
    },
} as const;

// Stagger container for children animations
export const STAGGER_CONTAINER = {
    hidden: { opacity: 0 },
    visible: {
        opacity: 1,
        transition: {
            staggerChildren: 0.08,
            delayChildren: 0.1,
        },
    },
} as const;

// Stagger item for children
export const STAGGER_ITEM = {
    hidden: { opacity: 0, y: 20 },
    visible: {
        opacity: 1,
        y: 0,
        transition: { duration: DURATION.normal, ease: EASING.outExpo },
    },
} as const;
