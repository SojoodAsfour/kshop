import React from 'react'
import { Box, Typography, Pagination, Divider } from '@mui/material';
import ReviewItem from '../ui/ReviewItem';
import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import ReviewForm from './ReviewForm';

export default function ProductReviews({ reviews, productId }) {

    const { t } = useTranslation();
    const [page, setPage] = useState(1);
    const reviewsPerPage = 4;
    const sortedReviews = [...(reviews || [])].sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
    const pageCount = Math.ceil(sortedReviews.length / reviewsPerPage);
    const paginatedReviews = sortedReviews.slice((page - 1) * reviewsPerPage, page * reviewsPerPage);

    return (
        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 3, mt: { xs: 4, md: 6 } }}>

            <Typography variant='h4' component='h2' sx={{ fontWeight: 600 }}>
                {t('products.reviews')} ({sortedReviews.length})
            </Typography>

            <Divider />

            <Box sx={{
                display: 'grid', gap: { xs: 3, md: 4 }, alignItems: 'start',
                gridTemplateColumns: {
                    xs: 'minmax(0, 1fr)',
                    md: 'minmax(0, 1fr) minmax(0, 2fr)'
                }
            }}>

                <ReviewForm productId={productId} onReviewAdded={() => setPage(1)} />

                {sortedReviews.length === 0 ? (
                    <Box sx={{ py: 4, textAlign: 'center' }}>
                        <Typography color='text.secondary'>
                            {t('productDetails.noReviews')}
                        </Typography>
                    </Box>
                ) : (
                    <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2, minWidth: 0 }}>

                        {paginatedReviews.map((review, index) => (
                            <ReviewItem key={`${review.userName}-${review.createdAt}-${index}`} review={review} />
                        ))}

                        {pageCount > 1 && (
                            <Box sx={{ display: 'flex', justifyContent: 'center', mt: 2 }}>
                                <Pagination count={pageCount} page={page}
                                    onChange={(event, value) => setPage(value)}
                                    color='primary' size='small'
                                    siblingCount={1} boundaryCount={1}
                                />
                            </Box>
                        )}

                    </Box>
                )}

            </Box>

        </Box>
    )
}