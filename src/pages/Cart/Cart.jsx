import React from 'react'
import useCart from '../../hooks/useCart';
import { Box } from '@mui/system';
import CartItem from '../../components/Cart/CartItem';
import CartSummary from '../../components/Cart/CartSummary';
import useClearCart from '../../hooks/useClearCart';
import { toast } from 'react-toastify';
import { useState } from 'react';
import ConfirmDialog from '../../components/ui/ConfirmDialog';
import useCartProducts from '../../hooks/useCartProducts';
import PageContainer from '../../components/ui/PageContainer';
import { useTranslation } from 'react-i18next';
import CartHeader from '../../components/Cart/CartHeader';
import CartActions from '../../components/Cart/CartActions';
import EmptyCart from '../../components/Cart/EmptyCart';
import LoadingState from '../../components/ui/LoadingState';
import ErrorState from '../../components/ui/ErrorState';

export default function Cart() {
    const { t } = useTranslation();
    const { mutate: clearCart, isPending: isClearing } = useClearCart();
    const handleClearCart = () => {
        clearCart(undefined, {
            onSuccess: () => {
                toast.success(t('cart.clearSuccess'));
                setOpenConfirm(false);
            },
            onError: () => toast.error(t('cart.clearError'))
        });
    }
    const { data, isPending, isError } = useCart();
    const products = useCartProducts(data?.items);
    const [openConfirm, setOpenConfirm] = useState(false);
    if (isPending) {
        return <LoadingState />
    }

    if (isError) {
        return <ErrorState message={t('cart.fetchError')} />
    }

    if (data?.items?.length === 0) {
        return (
            <PageContainer>
                <Box sx={{ py: { xs: 3, md: 5 } }}>
                    <CartHeader count={0} />
                    <EmptyCart />
                </Box>
            </PageContainer>
        )
    }

    return (
        <>
            <ConfirmDialog open={openConfirm} onClose={() => setOpenConfirm(false)} onConfirm={handleClearCart}
                title={t('cart.clearTitle')} message={t('cart.clearMessage')} isPending={isClearing}
            />
            <PageContainer>
                <Box sx={{ pt: { xs: 3, sm: 4, md: 5 }, pb: { xs: 3, sm: 5, md: 8 } }}>
                    <CartHeader count={data?.items?.reduce((total, item) => total + item.count, 0) || 0} />
                    <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', md: '2fr 1fr' }, gap: 3, alignItems: 'start' }}>
                        <Box sx={{ minWidth: 0 }}>
                            <CartActions count={data?.items?.reduce((total, item) => total + item.count, 0) || 0}
                                onClear={() => setOpenConfirm(true)} isClearing={isClearing} />
                            {data?.items?.map((item, index) => (
                                <CartItem key={item.productId} item={item} image={products[index]?.data?.image} />
                            ))}
                        </Box>
                        <Box sx={{ minWidth: 0 }}>
                            <CartSummary total={data?.cartTotal || 0} />
                        </Box>
                    </Box>
                </Box>
            </PageContainer>
        </>
    )
}