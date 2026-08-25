// Theme configuration for A.U.R.A BUDDY
export const theme = {
  colors: {
    background: '#0a0e27', // Dark space-like background
    primary: '#00ff00', // Matrix green
    accent: '#00cc00', // Lighter green
    secondary: '#004d00', // Dark green
    text: '#00ff00',
    textSecondary: '#00cc00',
    userMessage: '#1a3a1a',
    aiMessage: '#0d1f0d',
    border: '#00ff00',
    error: '#ff0000',
    success: '#00ff00',
    warning: '#ffaa00',
  },
  spacing: {
    xs: 4,
    sm: 8,
    md: 16,
    lg: 24,
    xl: 32,
  },
  borderRadius: {
    sm: 4,
    md: 8,
    lg: 12,
    xl: 16,
  },
  typography: {
    h1: {
      fontSize: 28,
      fontWeight: 'bold',
      letterSpacing: 2,
    },
    h2: {
      fontSize: 24,
      fontWeight: 'bold',
      letterSpacing: 1.5,
    },
    h3: {
      fontSize: 20,
      fontWeight: 'bold',
      letterSpacing: 1,
    },
    body: {
      fontSize: 16,
      fontWeight: '400',
    },
    small: {
      fontSize: 12,
      fontWeight: '400',
    },
  },
  shadows: {
    sm: {
      shadowColor: '#000',
      shadowOffset: { width: 0, height: 1 },
      shadowOpacity: 0.2,
      shadowRadius: 1.41,
      elevation: 2,
    },
    md: {
      shadowColor: '#000',
      shadowOffset: { width: 0, height: 2 },
      shadowOpacity: 0.25,
      shadowRadius: 3.84,
      elevation: 5,
    },
    lg: {
      shadowColor: '#000',
      shadowOffset: { width: 0, height: 4 },
      shadowOpacity: 0.3,
      shadowRadius: 4.65,
      elevation: 8,
    },
  },
};
