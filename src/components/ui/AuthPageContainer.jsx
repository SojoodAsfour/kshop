import React from 'react';
import { Box } from '@mui/material';

export default function AuthPageContainer({ children }) {

    return (
        <Box sx={{ width: { xs: '100%', md: '50%' }, bgcolor: 'background.paper', p: { xs: 3, md: 5 }, minHeight: { xs: 'auto', md: '100vh' }, boxSizing: 'border-box',
            display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center'
        }}>
            <Box sx={{ width: '100%', maxWidth: '400px' }}>
                {children}
            </Box>
        </Box>
    )
}