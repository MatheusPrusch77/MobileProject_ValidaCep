// Tema centralizado para o aplicativo
export const theme = {
  colors: {
    // Cores principais
    primary: '#667eea',
    secondary: '#764ba2',
    success: '#4caf50',
    warning: '#ff9800',
    info: '#1976d2',
    error: '#f44336',
    
    // Cores de texto
    textPrimary: '#2c3e50',
    textSecondary: '#7f8c8d',
    textLight: '#ffffff',
    
    // Cores de fundo
    background: '#f8f9fa',
    surface: '#ffffff',
    surfaceTransparent: 'rgba(255, 255, 255, 0.9)',
    
    // Gradientes
    gradientPrimary: ['#667eea', '#764ba2'],
    gradientSuccess: ['#4caf50', '#45a049'],
    gradientWarning: ['#ff9800', '#f57c00'],
    
    // Cores de estado
    disabled: '#cccccc',
    border: '#e0e0e0',
    shadow: '#000000',
  },
  
  spacing: {
    xs: 4,
    sm: 8,
    md: 16,
    lg: 24,
    xl: 32,
    xxl: 48,
  },
  
  borderRadius: {
    sm: 8,
    md: 12,
    lg: 16,
    xl: 20,
    xxl: 24,
  },
  
  typography: {
    h1: {
      fontSize: 32,
      fontWeight: 'bold',
      letterSpacing: 0.5,
    },
    h2: {
      fontSize: 24,
      fontWeight: 'bold',
      letterSpacing: 0.3,
    },
    h3: {
      fontSize: 20,
      fontWeight: 'bold',
      letterSpacing: 0.2,
    },
    body: {
      fontSize: 16,
      lineHeight: 24,
    },
    caption: {
      fontSize: 14,
      lineHeight: 20,
    },
    button: {
      fontSize: 18,
      fontWeight: 'bold',
      letterSpacing: 0.5,
    },
  },
  
  shadows: {
    small: {
      shadowColor: '#000',
      shadowOffset: { width: 0, height: 2 },
      shadowOpacity: 0.1,
      shadowRadius: 4,
      elevation: 4,
    },
    medium: {
      shadowColor: '#000',
      shadowOffset: { width: 0, height: 4 },
      shadowOpacity: 0.1,
      shadowRadius: 8,
      elevation: 6,
    },
    large: {
      shadowColor: '#000',
      shadowOffset: { width: 0, height: 6 },
      shadowOpacity: 0.15,
      shadowRadius: 12,
      elevation: 8,
    },
  },
  
  animations: {
    duration: {
      fast: 200,
      normal: 400,
      slow: 800,
    },
    easing: {
      spring: {
        tension: 100,
        friction: 8,
      },
    },
  },
};

export default theme;
