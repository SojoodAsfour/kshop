import React from 'react'
import { Box, Alert } from '@mui/material';
import PageContainer from './PageContainer';

export default function ErrorState({ message, withContainer = true, py = 5, centered = false }) {

    const content = (
        <Box sx={{ py: py, display: centered ? 'flex' : 'block', justifyContent: 'center', alignItems: 'center' }}>
            <Alert severity="error">{message}</Alert>
        </Box>
    )
    if (withContainer) {
        return <PageContainer>{content}</PageContainer>
    }
    return content;
}