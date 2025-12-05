'use client';

import { createTheme } from '@mui/material/styles';
import { Roboto, Playfair_Display } from 'next/font/google';

const roboto = Roboto({
  weight: ['300', '400', '500', '700'],
  subsets: ['latin'],
  display: 'swap',
});

const playfair = Playfair_Display({
  weight: ['400', '500', '600', '700'],
  subsets: ['latin'],
  display: 'swap',
});

const theme = createTheme({
  palette: {
    mode: 'light',
    primary: {
      main: '#1976D2', // Professional Blue
    },
    secondary: {
      main: '#4CAF50', // Success Green
    },
    background: {
      default: '#f5f5f5',
      paper: '#ffffff',
    },
  },
  typography: {
    fontFamily: roboto.style.fontFamily,
    h1: {
      fontFamily: playfair.style.fontFamily,
      fontWeight: 700,
    },
    h2: {
      fontFamily: playfair.style.fontFamily,
      fontWeight: 600,
    },
    h3: {
      fontFamily: playfair.style.fontFamily,
      fontWeight: 600,
    },
    h4: {
      fontFamily: playfair.style.fontFamily,
      fontWeight: 600,
    },
    h5: {
      fontFamily: playfair.style.fontFamily,
      fontWeight: 500,
    },
    h6: {
      fontFamily: playfair.style.fontFamily,
      fontWeight: 500,
    },
  },
  components: {
    MuiButton: {
      styleOverrides: {
        root: {
          textTransform: 'none',
          borderRadius: 8,
        },
      },
    },
    MuiPaper: {
      styleOverrides: {
        rounded: {
          borderRadius: 12,
        },
      },
    },
    MuiCard: {
      styleOverrides: {
        root: {
          borderRadius: 12,
          boxShadow: '0px 4px 20px rgba(0, 0, 0, 0.05)',
        },
      },
    },
  },
});

export default theme;
