import React from 'react'
import { Box, CircularProgress } from '@mui/material';
import PageContainer from './PageContainer';

export default function LoadingState({ minHeight = '50vh', withContainer = true, py = 0 }) {

    const content = (
        <Box sx={{ minHeight: minHeight, display: 'flex', justifyContent: 'center', alignItems: 'center', py: py }}>
            <CircularProgress />
        </Box>
    )
    if (withContainer) {
        return <PageContainer>{content}</PageContainer>
    }
    return content;
}