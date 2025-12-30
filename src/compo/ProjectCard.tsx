// src/components/ProjectCard.tsx
'use client';
import { Box, Typography, Button, Stack, Chip } from '@mui/material';
import { Project } from '@/data/projects';
import LaunchIcon from '@mui/icons-material/Launch';
import GitHubIcon from '@mui/icons-material/GitHub';

export default function ProjectCard({ project }: { project: Project }) {
  return (
    <Box sx={{ 
      p: 4, 
      height: '100%',
      display: 'flex',
      flexDirection: 'column',
      backgroundColor: 'rgba(255, 255, 255, 0.03)',
      backdropFilter: 'blur(12px)',
      borderRadius: '20px',
      border: '1px solid rgba(255, 255, 255, 0.1)',
      transition: 'transform 0.3s ease, border-color 0.3s ease',
      '&:hover': {
        transform: 'translateY(-5px)',
        borderColor: 'rgba(129, 140, 248, 0.4)',
      }
    }}>
      <Typography variant="h5" fontWeight="bold" gutterBottom>
        {project.title}
      </Typography>
      
      <Stack direction="row" spacing={1} sx={{ mb: 2 }}>
        {project.tags.map((tag) => (
          <Chip key={tag} label={tag} size="small" sx={{ fontSize: '0.7rem', backgroundColor: 'rgba(129, 140, 248, 0.1)' }} />
        ))}
      </Stack>

      <Typography sx={{ mb: 4, color: 'rgba(255,255,255,0.7)', flexGrow: 1 }}>
        {project.description}
      </Typography>

      <Stack direction="row" spacing={2}>
        <Button 
          variant="contained" 
          size="small" 
          startIcon={<LaunchIcon />}
          href={project.liveUrl}
          target="_blank"
        >
          Live Demo
        </Button>
        <Button 
          variant="outlined" 
          size="small" 
          startIcon={<GitHubIcon />}
          href={project.githubUrl}
          target="_blank"
          sx={{ color: 'white', borderColor: 'rgba(255,255,255,0.3)' }}
        >
          Code
        </Button>
      </Stack>
    </Box>
  );
}