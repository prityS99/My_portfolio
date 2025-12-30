'use client';

import React from 'react';
import {
  Box,
  Container,
  Typography,
  Avatar,
  Stack,
  IconButton,
  Button,
  Chip,
  Card,
  CardContent,
  Grid,
  createTheme,
  ThemeProvider,
  CssBaseline
} from '@mui/material';
import { GitHub, LinkedIn, Twitter, Email, Language, RocketLaunch } from '@mui/icons-material';
import image from "../../public/img.jpeg";
import Link from 'next/link';


// 1. Create a sleek Dark Theme
const darkTheme = createTheme({
  palette: {
    mode: 'dark',
    primary: {
      main: '#38bdf8', // Modern Sky Blue
    },
    background: {
      default: '#0f172a',
      paper: '#1e293b',
    },
  },
  typography: {
    fontFamily: 'Inter, sans-serif',
  },
});

// 2. Dummy Project Data
const projects = [
  { title: "E-Commerce App", tech: "Next.js, TS, Stripe", desc: "A high-performance storefront with seamless checkout." },
  { title: "SaaS Dashboard", tech: "React, MUI, Recharts", desc: "Real-time analytics platform with interactive data viz." },
  { title: "AI Image Gen", tech: "OpenAI, TSX, Tailwind", desc: "Generating art via DALL-E API with custom prompt tuning." },
];

export default function Home() {
  return (
    <ThemeProvider theme={darkTheme}>
      <CssBaseline />

      {/* Main Wrapper with Linear Gradient */}
      <Box
        sx={{
          minHeight: '100vh',
          background: 'linear-gradient(135deg, #0f172a 0%, #1e293b 50%, #0f172a 100%)',
          color: 'white',
          pb: 10,
        }}
      >
        {/* --- HERO SECTION --- */}
        <Container maxWidth="md" sx={{ pt: 12, pb: 8 }}>
          <Stack spacing={4} alignItems="center" textAlign="center">
            {/* Photo with Glow Effect */}
            <Avatar
              src="/img.jpeg"
              alt="Prity Sarkar"
              sx={{
                width: 160,
                height: 160,
                border: '4px solid #38bdf8',
                boxShadow: '0px 0px 30px rgba(56, 189, 248, 0.4)'
              }}
            />

            <Box>
              <Typography variant="h2" fontWeight="800" sx={{ letterSpacing: -1, mb: 1 }}>
                Prity Sarkar
              </Typography>
              <Typography variant="h6" sx={{ color: '#94a3b8', fontWeight: 800, mb: 3 }}>
                Frontend Developer Specializing in Modern Web Apps
              </Typography>

              <Stack direction="row" spacing={1} justifyContent="center" flexWrap="wrap" gap={1.5}>
                {['Next.Js', 'React.JS', 'TypeScript', 'Material UI', 'React Query', 'Redux Toolkit'].map((skill) => (
                  <Chip
                    key={skill}
                    label={skill}
                    sx={{
                      bgcolor: 'rgba(56, 189, 248, 0.1)',
                      color: '#38bdf8',
                      border: '1px solid rgba(56, 189, 248, 0.3)',
                      fontWeight: '600',
                      px: 1,
                      py: 2,
                      transition: 'all 0.3s ease', 
                      cursor: 'pointer',
                      '&:hover': {
                        bgcolor: 'rgba(56, 189, 248, 0.2)', 
                        transform: 'translateY(-5px)', 
                        borderColor: '#38bdf8', 
                        boxShadow: '0px 5px 15px rgba(56, 189, 248, 0.3)', 
                      }
                    }}
                  />
                ))}
              </Stack>
            </Box>

            {/* Social Links */}
            <Stack direction="row" spacing={2}>
              {[
                { icon: <GitHub />, link: "https://github.com" },
                { icon: <LinkedIn />, link: "https://linkedin.com" },
                { icon: <Email />, link: "99pritys@gmail.com" }
              ].map((social, i) => (
                <IconButton
                  key={i}
                  component="a"
                  href={social.link}
                  target="_blank"
                  sx={{
                    color: 'white',
                    transition: '0.2s',
                    '&:hover': { color: '#38bdf8', transform: 'scale(1.2)' }
                  }}
                >
                  {social.icon}
                </IconButton>
              ))}
            </Stack>

            <Link href="/contact" style={{ textDecoration: 'none' }}>
              <Button
                variant="contained"
                size="large"
                startIcon={<RocketLaunch />}
                sx={{
                  borderRadius: 8,
                  px: 5,
                  py: 1.5,
                  fontWeight: 'bold',
                  textTransform: 'none',
                  boxShadow: '0px 4px 14px rgba(56, 189, 248, 0.4)',
                  '&:hover': {
                    transform: 'scale(1.05)',
                    transition: '0.2s'
                  }
                }}
              >
                Get In Touch
              </Button>
            </Link>
          </Stack>
        </Container>

        {/* --- PROJECTS SECTION --- */}
        <Container maxWidth="lg">
          <Typography variant="h4" fontWeight="bold" sx={{ mb: 6, textAlign: 'center' }}>
            My Projects
          </Typography>

          {/* New Grid2 Syntax */}
          <Grid container spacing={4}>
            {projects.map((project, index) => (
              <Grid size={{ xs: 12, sm: 6, md: 4 }} key={index}>
                <Card sx={{
                  height: '100%',
                  bgcolor: 'rgba(30, 41, 59, 0.7)',
                  backdropFilter: 'blur(12px)',
                  border: '1px solid rgba(255,255,255,0.1)',
                  transition: 'all 0.3s ease-in-out',
                  '&:hover': {
                    transform: 'translateY(-8px)',
                    borderColor: '#38bdf8',
                    boxShadow: '0px 10px 20px rgba(0,0,0,0.4)'
                  }
                }}>
                  <CardContent sx={{ p: 4 }}>
                    <Typography variant="caption" color="primary" fontWeight="bold" sx={{ letterSpacing: 1.2 }}>
                      {project.tech.toUpperCase()}
                    </Typography>
                    <Typography variant="h5" fontWeight="bold" sx={{ mt: 1, mb: 2 }}>
                      {project.title}
                    </Typography>
                    <Typography variant="body2" sx={{ color: '#94a3b8', lineHeight: 1.6, mb: 3 }}>
                      {project.desc}
                    </Typography>
                    <Button
                      size="small"
                      endIcon={<Language />}
                      sx={{ textTransform: 'none', fontWeight: 'bold' }}
                    >
                      Live Demo
                    </Button>
                  </CardContent>
                </Card>
              </Grid>
            ))}
          </Grid>
        </Container>
      </Box>
    </ThemeProvider>
  );
}