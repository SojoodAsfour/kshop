import React from 'react'
import { Box, Paper, Typography } from '@mui/material';
import PageContainer from '../../components/ui/PageContainer';
import CheckoutHeader from '../../components/Checkout/CheckoutHeader';
import CustomButton from '../../components/ui/CustomButton';
import CheckCircleOutlineIcon from '@mui/icons-material/CheckCircleOutlined';
import PaymentsOutlinedIcon from '@mui/icons-material/PaymentsOutlined';
import { useTranslation } from 'react-i18next';
import { useNavigate, useLocation, Navigate } from 'react-router-dom';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';

export default function Confirmation() {

    const { t, i18n } = useTranslation();
    const navigate = useNavigate();
    const location = useLocation();
    const paymentMethod = location.state?.paymentMethod;

    if (paymentMethod !== 'Cash') {
        return <Navigate to='/cart' replace />
    }

    return (
        <PageContainer>
            <Box sx={{ pt: { xs: 3, sm: 4, md: 5 }, pb: { xs: 3, sm: 5, md: 8 } }}>

                <CheckoutHeader activeStep={3} />
                <Paper sx={{ p: { xs: 3, sm: 5, md: 7 }, bgcolor: 'background.paper', border: 1, borderColor: 'divider', borderRadius: 3, boxShadow: 1,display: 'flex', flexDirection: 'column', alignItems: 'center',textAlign: 'center', gap: 2}}>

                    <Box sx={{ bgcolor: 'background.soft', color: 'primary.main',
                        width: { xs: 80, md: 110 }, height: { xs: 80, md: 110 },
                        borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                        <CheckCircleOutlineIcon sx={{ fontSize: { xs: 40, md: 55 } }} />
                    </Box>

                    <Typography variant='overline' color='primary.main' sx={{ letterSpacing: 2 }}>
                        {t('checkout.orderConfirmed')}
                    </Typography>

                    <Typography variant='h3' sx={{ fontSize: { xs: '1.5rem', sm: '2rem', md: '2.5rem' } }}>
                        {t('checkout.thankYou')}
                    </Typography>

                    <Typography variant='body2' color='text.secondary'>
                        {t('checkout.orderSuccess')}
                    </Typography>

                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, bgcolor: 'background.soft', borderRadius: 2, p: 2,
                        width: '100%', maxWidth: 400, textAlign: 'start' }}>
                        <PaymentsOutlinedIcon sx={{ color: 'primary.main', fontSize: 30 }} />

                        <Box>
                            <Typography variant='caption' color='text.secondary'>
                                {t('checkout.paymentMethod')}
                            </Typography>

                            <Typography variant='body2' sx={{ fontWeight: 600 }}>
                                {t('checkout.cash')}
                            </Typography>
                        </Box>
                    </Box>

                    <Typography variant='body2' color='text.secondary'>
                        {t('checkout.cashDescription')}
                    </Typography>

                    <CustomButton variant='contained' onClick={() => navigate('/shop')} sx={{mt: 2, width: { xs: '100%', sm: 'auto' }, px: 4, borderRadius: 5, display: 'flex', alignItems: 'center', gap: 1 }}>
                        {t('cart.continueShopping')}
                        {i18n.dir() === 'rtl' ? <ArrowBackIcon /> : <ArrowForwardIcon />}
                    </CustomButton>

                </Paper>
            </Box>
        </PageContainer>
    )
}