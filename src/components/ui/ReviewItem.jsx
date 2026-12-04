import React from 'react'
import { Paper, Typography } from '@mui/material';
import { Box } from '@mui/material';
import { Rating } from '@mui/material';
import { Avatar, Divider } from '@mui/material';
import { useTranslation } from 'react-i18next';

export default function ReviewItem({ review }) {

    const { i18n } = useTranslation();

    return (
        <Paper sx={{ p: { xs: 2, md: 3 }, bgcolor: 'background.paper',  border: 1, borderColor: 'divider', borderRadius: 2,
            boxShadow: 0, display: 'flex', flexDirection: 'column', gap: 2 }}>
            <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 2, flexWrap: 'wrap' }}>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, minWidth: 0 }}>
                    <Avatar sx={{ bgcolor: 'background.soft', color: 'primary.main', fontWeight: 600 }}>
                        {review.userName?.charAt(0).toUpperCase()}
                    </Avatar>

                    <Box sx={{ minWidth: 0 }}>
                        <Typography variant='body2' sx={{ fontWeight: 600, overflowWrap: 'anywhere' }}>
                            {review.userName}
                        </Typography>

                        <Typography variant='caption' color='text.secondary'>
                            {new Date(review.createdAt).toLocaleDateString(i18n.language, { year: 'numeric',
                                month: 'short',
                                day: 'numeric'
                            })}
                        </Typography>
                    </Box>
                </Box>
                <Rating value={review.rating} readOnly size='small' sx={{ color: 'primary.main' }} />
            </Box>
            <Divider />
            <Typography variant='body2' sx={{ lineHeight: 1.8, overflowWrap: 'anywhere' }} dir='auto'>
                {review.comment}
            </Typography>

        </Paper>
    )
}