import React from 'react';
import { Box, Typography } from '@mui/material';

export default function AuthHeader({ icon: Icon, title, description }) {
    return (
        <Box>
            <Box sx={{width: '48px', height: '48px',borderRadius: '50%', bgcolor: 'secondary.main', display: 'flex', justifyContent: 'center', alignItems: 'center', mx: 'auto', mb: 2 }}>
                <Icon sx={{ color: 'primary.main', fontSize: '24px' }} />
            </Box>
            <Typography component="h1" sx={{fontSize: { xs: '26px', md: '30px' }, fontWeight: 'bold', textAlign: 'center', mb: 1}}>
                {title}
            </Typography>
            <Typography sx={{ fontSize: '12px', color: 'natural.main',textAlign: 'center', lineHeight: 1.6, mb: 3 }}>
                {description}
            </Typography>
        </Box>
    )
}