import React from 'react'
import { Box, Paper, Typography, Divider } from '@mui/material';
import CustomButton from '../ui/CustomButton';
import { useTranslation } from 'react-i18next';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import { CircularProgress } from '@mui/material';

export default function CheckoutSummary({ items, products, total, paymentMethod, onCheckout, isPending }) {

    const { t, i18n } = useTranslation();
    return (
        <Paper sx={{
            p: { xs: 1.5, sm: 2, md: 3 }, bgcolor: 'background.paper',
            border: 1, borderColor: 'divider', borderRadius: 2, boxShadow: 1
        }}>

            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 1, mb: 3, flexWrap: 'wrap' }}>
                <Typography variant='h4' sx={{ fontSize: { xs: '1.1rem', md: '1.3rem' } }}>
                    {t('checkout.inYourBag')}
                </Typography>

                <Typography variant='caption' color='text.secondary'>
                    {t('cart.itemCount', { count: items.reduce((total, item) => total + item.count, 0) })}
                </Typography>
            </Box>

            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>

                {items.map((item) => {
                    const image = products?.find((product) => product.id === item.productId)?.image;
                    const originalTotal = item.price * item.count;
                    const hasDiscount = item.totalPrice < originalTotal;

                    return (
                        <Box key={item.productId} sx={{
                            display: 'flex', alignItems: 'center', gap: { xs: 1, md: 2 },
                            borderBottom: 1, borderColor: 'divider', pb: 2
                        }}>

                            {image &&
                                <Box component='img' src={image} alt={item.productName} sx={{
                                    width: { xs: 55, sm: 75, md: 90 }, height: { xs: 65, sm: 85, md: 100 },
                                    objectFit: 'contain', bgcolor: 'background.soft', borderRadius: 1, flexShrink: 0
                                }} />}

                            <Box sx={{ flex: 1, minWidth: 0 }}>
                                <Typography variant='h6' sx={{ fontSize: { xs: '0.8rem', md: '1rem' }, overflowWrap: 'anywhere' }}>
                                    {item.productName}
                                </Typography>

                                <Typography variant='caption' color='text.secondary'>
                                    {t('cart.quantity')}: {item.count}
                                </Typography>
                            </Box>

                            <Box sx={{ textAlign: 'end', flexShrink: 0 }}>
                                {hasDiscount && (
                                    <Typography variant='caption' color='text.secondary' sx={{ display: 'block', textDecoration: 'line-through' }}>
                                        ${originalTotal.toFixed(2)}
                                    </Typography>
                                )}

                                <Typography color={hasDiscount ? 'primary.main' : 'text.primary'} sx={{ fontSize: { xs: '0.85rem', md: '1rem' }, fontWeight: 600 }}>
                                    ${item.totalPrice}
                                </Typography>
                            </Box>

                        </Box>
                    )
                })}

            </Box>

            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 1, my: 3 }}>
                <Typography variant='body2' color='text.secondary'>
                    {t('cart.subtotal')}
                </Typography>

                <Typography variant='body2' sx={{ fontWeight: 600 }}>
                    ${total}
                </Typography>
            </Box>

            <Box sx={{
                display: 'flex', justifyContent: 'space-between', alignItems: 'center',
                bgcolor: 'background.soft', borderRadius: 2, p: { xs: 2, md: 3 }, gap: 1
            }}>
                <Typography variant='body2' sx={{ fontWeight: 600 }}>
                    {t('checkout.totalDue')}
                </Typography>

                <Typography variant='h5' color='primary.main' sx={{ fontWeight: 600, fontSize: { xs: '1.3rem', md: '1.8rem' } }}>
                    ${total}
                </Typography>
            </Box>

            <CustomButton fullWidth variant='contained' disabled={isPending || !paymentMethod || !onCheckout} onClick={onCheckout} sx={{
                mt: 3, borderRadius: 5, display: 'flex', alignItems: 'center', gap: 1,
                fontSize: { xs: '0.75rem', md: '0.875rem' }
            }}>
                {isPending ? <CircularProgress size={22} color='inherit' /> : (
                    <>
                        {paymentMethod === 'Visa' ? t('checkout.proceedToPayment') : t('checkout.placeOrder')}
                        {i18n.dir() === 'rtl' ? <ArrowBackIcon sx={{ fontSize: 16 }} /> : <ArrowForwardIcon sx={{ fontSize: 16 }} />}
                    </>
                )}
            </CustomButton>
        </Paper>
    )
}