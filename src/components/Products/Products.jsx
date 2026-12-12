import React from 'react'
import Box from '@mui/material/Box';
import { Alert, CircularProgress, Typography, Button } from '@mui/material';
import { useProducts } from '../../hooks/UseProducts';
import ProductCard from '../ui/ProductCard';
import PageContainer from '../ui/PageContainer';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';

export default function Product({ title = 'Products', limit, products, subtitle, description, viewAllLink }) {

    const { data, isPending, isError } = useProducts(undefined, !products);
    const { t } = useTranslation();
    const visibleProducts = products ? products.slice(0, limit) : limit ? data?.slice(0, limit) : data;

    if (!products && isPending) {
        return (
            <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
                <CircularProgress />
            </Box>
        )
    }

    if (!products && isError) {
        return (
            <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
                <Alert severity="error">{t('products.errorFetching')}</Alert>
            </Box>
        )
    }

    if (products && !products.length) {
        return null;
    }

    return (
        <PageContainer>
            <Box sx={{ pt: { xs: 4, md: 5 }, pb: { xs: 5, md: 8 } }}>
                {subtitle && <Typography variant='overline' color='primary'>
                    {subtitle}
                </Typography>}

                <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 2, mb: 2 }}>
                    <Typography variant="h2">
                        {title === 'Products' ? t('products.title') : title}
                    </Typography>

                    {viewAllLink && <Button component={Link} to={viewAllLink} sx={{ flexShrink: 0 }}>
                        {t('products.viewAll')}
                    </Button>}
                </Box>

                {description && <Typography variant='body2' color='text.secondary' sx={{ mb: 4 }}>
                    {description}
                </Typography>}

                <Box sx={{ display: 'grid', gap: 2, gridTemplateColumns: { xs: "repeat(1, 1fr)", sm: "repeat(2, 1fr)", md: "repeat(4, 1fr)", } }}>
                    {visibleProducts?.map((product) => (
                        <ProductCard key={product.id} product={product} />
                    ))}
                </Box>
            </Box>
        </PageContainer>
    )
}