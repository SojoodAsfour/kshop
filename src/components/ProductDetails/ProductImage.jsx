import React from 'react'
import { Box, Paper } from '@mui/material';

export default function ProductImage({ product }) {

    return (
        <Paper sx={{  bgcolor: 'background.paper', border: 1, borderColor: 'divider',
            borderRadius: 2, boxShadow: 1, overflow: 'hidden', alignSelf: 'start',
            minWidth: 0
        }}>
            <Box component='img' src={product.image} alt={product.name || ''}
                sx={{ width: '100%', height: { xs: 280, sm: 350, md: 450 }, objectFit: 'contain', display: 'block', p: 2 }}
            />
        </Paper>
    )
}