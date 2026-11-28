import React from 'react'
import useCart from '../../hooks/useCart';
import { Box } from '@mui/system';
import { CircularProgress } from '@mui/material';
import { Alert } from '@mui/material';
import PageContainer from '../../components/ui/PageContainer';
import { useTranslation } from 'react-i18next';
import { Typography } from '@mui/material';
import CustomButton from '../../components/ui/CustomButton';
import { useNavigate } from 'react-router-dom';
import CheckoutHeader from '../../components/Checkout/CheckoutHeader';
import { useState } from 'react';
import CheckoutPayment from '../../components/Checkout/CheckoutPayment';
import CheckoutSummary from '../../components/Checkout/CheckoutSummary';
import { useProducts } from '../../hooks/UseProducts';
import useCheckout from '../../hooks/useCheckout';
import { toast } from 'react-toastify';

export default function Checkout() {

    const { t } = useTranslation();
    const { data, isPending, isError } = useCart();
    const { data: products } = useProducts();
    const navigate = useNavigate();
    const [paymentMethod, setPaymentMethod] = useState('Visa');
    const { mutate: checkout, isPending: isCheckoutPending } = useCheckout();

    const handleCheckout = () => {
        checkout(paymentMethod, {
            onSuccess: (response) => {
                if (!response.success) {
                    toast.error(t('checkout.orderError'));
                    return;
                }
                if (paymentMethod === 'Visa') {
                    window.location.href = response.url
                    return;
                } else if (paymentMethod === 'Cash') {
                    toast.success(t('checkout.orderSuccess'));
                    navigate('/confirmation', {
                        state: { paymentMethod: 'Cash' },
                        replace: true
                    });
                } else {
                    toast.error(t('checkout.orderError'));
                }
            },
            onError: (error) => {
                toast.error(t('checkout.orderError'));
            }
        });
    }

    if (isPending) {
        return (
            <PageContainer>
                <Box sx={{ minHeight: '50vh', display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
                    <CircularProgress />
                </Box>
            </PageContainer>
        )
    }

    if (isError) {
        return (
            <PageContainer>
                <Box sx={{ py: 5 }}>
                    <Alert severity="error">{t('cart.fetchError')}</Alert>
                </Box>
            </PageContainer>
        )
    }

    if (data?.items?.length === 0) {
        return (
            <PageContainer>
                <Box sx={{ py: 8, textAlign: 'center' }}>
                    <Typography variant='h5'>
                        {t('cart.empty')}
                    </Typography>
                    <CustomButton variant='contained' sx={{ display: 'block', mx: 'auto', mt: 2 }} onClick={() => navigate('/shop')}>
                        {t('cart.continueShopping')}
                    </CustomButton>
                </Box>
            </PageContainer>
        )
    }

    return (
        <PageContainer>
            <Box sx={{ pt: { xs: 3, sm: 4, md: 5 }, pb: { xs: 3, sm: 5, md: 8 } }}>

                <CheckoutHeader activeStep={1} />

                <Box sx={{
                    display: 'grid', gridTemplateColumns: { xs: 'minmax(0, 1fr)', md: 'minmax(0, 2fr) minmax(0, 1fr)' },
                    gap: { xs: 2, md: 3 }, alignItems: 'start',
                }}>

                    <Box sx={{ minWidth: 0, order: { xs: 2, md: 1 } }}>
                        <CheckoutSummary items={data?.items || []} products={products} total={data?.cartTotal || 0}
                            paymentMethod={paymentMethod} isPending={isCheckoutPending} onCheckout={handleCheckout} />
                    </Box>


                    <Box sx={{ minWidth: 0, order: { xs: 1, md: 2 } }}>
                        <CheckoutPayment paymentMethod={paymentMethod} onPaymentChange={setPaymentMethod} isPending={isCheckoutPending} />
                    </Box>

                </Box>
            </Box>
        </PageContainer>
    )
}