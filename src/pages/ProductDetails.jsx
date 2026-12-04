import React from 'react'
import { useParams } from 'react-router-dom';
import useProduct from '../hooks/UseProduct';
import { Box, CircularProgress, Alert } from '@mui/material';
import useAddToCard from '../hooks/useAddToCard';
import { useAuthStore } from '../store/useAuthStore';
import { useNavigate } from 'react-router-dom';
import { toast, Bounce } from 'react-toastify';
import { useTranslation } from 'react-i18next';
import ProductImage from '../components/ProductDetails/ProductImage';
import ProductInfo from '../components/ProductDetails/ProductInfo';
import PageContainer from '../components/ui/PageContainer';
import { Breadcrumbs, Typography } from '@mui/material';
import { Link } from 'react-router-dom';
import NavigateNextIcon from '@mui/icons-material/NavigateNext';
import NavigateBeforeIcon from '@mui/icons-material/NavigateBefore';
import ProductReviews from '../components/ProductDetails/ProductReviews';

export default function ProductDetails() {
    const { t, i18n } = useTranslation();
    const token = useAuthStore((state) => state.token);
    const navigate = useNavigate();
    const { id } = useParams();
    const { mutate: addToCart, isPending: addToCartPending } = useAddToCard();
    const { data, isPending, isError } = useProduct(id);

    if (isPending) {
        return (
            <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', py: 8 }}>
                <CircularProgress />
            </Box>
        )
    }

    if (isError) {
        return (
            <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', py: 8 }}>
                <Alert severity="error">{t('products.errorFetching')}</Alert>
            </Box>
        )
    }

    const handleAddToCart = () => {
        if (!token) {
            navigate('/login');
            return;
        }
        addToCart(data.id, {
            onSuccess: () => {
                toast.success(t('productDetails.addedSuccess'), {
                    position: "top-right",
                    autoClose: 5000,
                    hideProgressBar: false,
                    closeOnClick: false,
                    pauseOnHover: true,
                    draggable: true,
                    progress: undefined,
                    theme: "light",
                    transition: Bounce,
                });
            },
            onError: (error) => {
                console.error('Error adding product to cart:', error);
            }
        });
    }

    return (
        <PageContainer>
            <Box sx={{ py: { xs: 3, md: 5 } }}>

                <Breadcrumbs separator={i18n.language === 'ar' ? <NavigateBeforeIcon fontSize='small' /> : <NavigateNextIcon fontSize='small' />}
                    aria-label={t('productDetails.breadcrumbs')} sx={{ mb: 3 }}>

                    <Typography component={Link} to="/" variant='body2'
                        sx={{ color: 'text.secondary', textDecoration: 'none', '&:hover': { color: 'primary.main' } }}>
                        {t('nav.home')}
                    </Typography>

                    <Typography component={Link} to="/shop" variant='body2'
                        sx={{ color: 'text.secondary', textDecoration: 'none', '&:hover': { color: 'primary.main' } }}>
                        {t('nav.shop')}
                    </Typography>

                    <Typography variant='body2' color='primary.main' aria-current='page'
                        sx={{ fontWeight: 600, overflowWrap: 'anywhere' }}>
                        {data.name || t('productDetails.title')}
                    </Typography>

                </Breadcrumbs>

                <Box sx={{
                    display: 'grid', gap: { xs: 3, md: 5 }, alignItems: 'start',
                    gridTemplateColumns: {
                        xs: 'minmax(0, 1fr)',
                        md: 'minmax(0, 1fr) minmax(0, 1fr)',
                    }
                }}>

                    <ProductImage key={id} product={data} />

                    <ProductInfo key={id} product={data} onAddToCart={handleAddToCart} isPending={addToCartPending} />

                </Box>

                <ProductReviews key={id} reviews={data.reviews} productId={data.id} />

            </Box>
        </PageContainer>
    )
}