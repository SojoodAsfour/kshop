import React from 'react'
import { useParams } from 'react-router-dom';
import useProduct from '../hooks/UseProduct';
import { Box, CircularProgress, Alert, Divider } from '@mui/material';
import ReviewItem from '../components/ui/ReviewItem';
import useAddToCard from '../hooks/useAddToCard';
import { useAuthStore } from '../store/useAuthStore';
import { useNavigate } from 'react-router-dom';
import { toast, Bounce } from 'react-toastify';
import { useTranslation } from 'react-i18next';
import ProductImage from '../components/ProductDetails/ProductImage';
import ProductInfo from '../components/ProductDetails/ProductInfo';
import PageContainer from '../components/ui/PageContainer';

export default function ProductDetails() {
    const { t } = useTranslation();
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

                <Box sx={{
                    display: 'grid', gap: { xs: 3, md: 5 }, alignItems: 'start',
                    gridTemplateColumns: {
                        xs: 'minmax(0, 1fr)',
                        md: 'minmax(0, 1fr) minmax(0, 1fr)',
                    }
                }}>

                    <ProductImage key={id} product={data} />

                    <ProductInfo product={data} onAddToCart={handleAddToCart} isPending={addToCartPending} />

                </Box>

                <Divider sx={{ my: 4, color: 'primary.main', fontSize: 20, fontWeight: 'bold' }}>{t('products.reviews')}</Divider>
                {(data.reviews || []).map((review, index) => (
                    <ReviewItem key={index} review={review} />
                ))}

            </Box>
        </PageContainer>
    )
}