// theme/theme.ts
'use client';
import { createTheme } from '@mui/material/styles';

const theme = createTheme({
  palette: {
    mode: 'dark',
    primary: {
      main: '#38bdf8', // Sky blue accent
    },
    background: {
      default: '#0f172a',
    },
  },
  typography: {
    fontFamily: '__Inter_Fallback_c3d621, sans-serif',
  },
});

export default theme;