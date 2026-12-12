import React from 'react'
import { Box, Typography } from '@mui/material';
import PageContainer from '../ui/PageContainer';
import Products from '../Products/Products';
import { useTranslation } from 'react-i18next';

export default function CategorySections({ categories }) {

    const { t } = useTranslation();

    if (!categories?.length) {
        return null;
    }

    return (
        <Box component='section' sx={{ py: { xs: 4, md: 6 } }}>
            <PageContainer>
                <Box sx={{ textAlign: 'center', mb: 2 }}>
                    <Typography variant='overline' color='primary'>
                        {t('categorySections.subtitle')}
                    </Typography>
                    <Typography variant='h2' sx={{ mb: 2 }}>
                        {t('categorySections.title')}
                    </Typography>
                    <Typography variant='body2' color='text.secondary'>
                        {t('categorySections.description')}
                    </Typography>
                </Box>
            </PageContainer>
            {categories.slice(0, 3).map((category) => (
                <Products key={category.categoryId} title={category.categoryName} limit={4} products={category.products} viewAllLink={`/shop?categoryId=${category.categoryId}`} />
            ))}
        </Box>
    )
}