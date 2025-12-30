
'use client';
import React from 'react';
import { Box, Container, Typography, Stack, Paper, IconButton, Button } from '@mui/material';
import { Phone, Email, LocationOn, ArrowBack } from '@mui/icons-material';
import Link from 'next/link';

export default function Contact() {
  const contactDetails = [
    { icon: <Phone color="primary" />, label: "Phone", value: "+91 8371050670", link: "tel:+918371050670" },
     { icon: <Phone color="primary" />, label: "Phone", value: "+91 9679620048", link: "tel:+919679320048" },
    { icon: <Email color="primary" />, label: "Email", value: "99pritys@example.com", link: "mailto:99pritys@example.com" },
    { icon: <LocationOn color="primary" />, label: "Address", value: "Kolkata, West Bengal, India", link: "#" },
  ];

  return (
    <Box sx={{ 
      minHeight: '100vh', 
      background: 'linear-gradient(135deg, #0f172a 0%, #1e293b 100%)',
      display: 'flex', alignItems: 'center', color: 'white' 
    }}>
      <Container maxWidth="sm">
        <Link href="/" style={{ textDecoration: 'none' }}>
          <Button startIcon={<ArrowBack />} sx={{ mb: 4, color: '#94a3b8' }}>Back to Portfolio</Button>
        </Link>
        
        <Paper sx={{ 
          p: 4, bgcolor: 'rgba(30, 41, 59, 0.7)', 
          backdropFilter: 'blur(10px)', 
          border: '1px solid rgba(255,255,255,0.1)',
          borderRadius: 4
        }}>
          <Typography variant="h4" fontWeight="bold" gutterBottom>Contact Details</Typography>
          <Typography sx={{ color: '#94a3b8', mb: 4 }}>I'm currently open to new opportunities!</Typography>
          
          <Stack spacing={3}>
            {contactDetails.map((item, i) => (
              <Stack key={i} direction="row" spacing={2} alignItems="center" 
                component="a" href={item.link}
                sx={{ 
                  textDecoration: 'none', color: 'inherit', p: 2, 
                  borderRadius: 2, transition: '0.3s',
                  '&:hover': { bgcolor: 'rgba(56, 189, 248, 0.1)' }
                }}
              >
                <Box sx={{ bgcolor: 'rgba(56, 189, 248, 0.1)', p: 1, borderRadius: 2, display: 'flex' }}>
                  {item.icon}
                </Box>
                <Box>
                  <Typography variant="caption" sx={{ color: '#38bdf8', fontWeight: 'bold' }}>{item.label}</Typography>
                  <Typography variant="body1">{item.value}</Typography>
                </Box>
              </Stack>
            ))}
          </Stack>
        </Paper>
      </Container>
    </Box>
  );
}