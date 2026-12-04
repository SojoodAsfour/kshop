import React from 'react'
import Box from '@mui/material/Box';
import { Pagination } from '@mui/material';

export default function ProductPagination({ page, pageCount, onPageChange }) {
    if (pageCount <= 1) {
        return null;
    }
    return (
        <Box sx={{ display: 'flex', justifyContent: 'center', mt: 4 }}>
            <Pagination count={pageCount} page={page} onChange={(event, value) => onPageChange(value)}  color='primary' />
        </Box>
    )
}