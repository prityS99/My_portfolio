// src/components/SocialLinks.tsx
import { Stack, IconButton, Tooltip } from '@mui/material';
import GitHubIcon from '@mui/icons-material/GitHub';
import LinkedInIcon from '@mui/icons-material/LinkedIn';
import EmailIcon from '@mui/icons-material/Email';

export default function SocialLinks() {
  const socialData = [
    { icon: <GitHubIcon />, label: 'GitHub', url: 'https://github.com/yourusername' },
    { icon: <LinkedInIcon />, label: 'LinkedIn', url: 'https://linkedin.com/in/yourusername' },
    { icon: <EmailIcon />, label: 'Email', url: 'mailto:your@email.com' },
  ];

  return (
    <Stack direction="row" spacing={2}>
      {socialData.map((social) => (
        <Tooltip key={social.label} title={social.label}>
          <IconButton 
            href={social.url} 
            target="_blank"
            sx={{ 
              color: 'white', 
              border: '1px solid rgba(255,255,255,0.1)',
              '&:hover': { backgroundColor: 'rgba(129, 140, 248, 0.2)', borderColor: '#818cf8' }
            }}
          >
            {social.icon}
          </IconButton>
        </Tooltip>
      ))}
    </Stack>
  );
}