import React from 'react'
import { Box, Paper, Typography, Radio, RadioGroup, FormControlLabel } from '@mui/material';
import CreditCardOutlinedIcon from '@mui/icons-material/CreditCardOutlined';
import PaymentsOutlinedIcon from '@mui/icons-material/PaymentsOutlined';
import { useTranslation } from 'react-i18next';

export default function CheckoutPayment({ paymentMethod, onPaymentChange, isPending }) {

    const { t } = useTranslation();

    const paymentMethods = [
        {
            value: 'Visa',
            title: t('checkout.visa'),
            description: t('checkout.visaDescription'),
            icon: <CreditCardOutlinedIcon />
        },
        {
            value: 'Cash',
            title: t('checkout.cash'),
            description: t('checkout.cashDescription'),
            icon: <PaymentsOutlinedIcon />
        }
    ];

    return (
        <Paper sx={{ p: { xs: 2, md: 3 }, bgcolor: 'background.paper', border: 1, borderColor: 'divider', borderRadius: 2, boxShadow: 1 }}>

            <Typography variant='h4' sx={{ fontSize: { xs: '1.1rem', md: '1.3rem' }, mb: 3 }}>
                {t('checkout.paymentMethod')}
            </Typography>

            <RadioGroup value={paymentMethod} onChange={(e) => onPaymentChange(e.target.value)} sx={{ gap: 2 }}>

                {paymentMethods.map((method) => (
                    <Box key={method.value} sx={{ border: 1, borderColor: paymentMethod === method.value ? 'primary.main' : 'divider', bgcolor: paymentMethod === method.value ? 'background.soft' : 'background.paper', borderRadius: 2, p: { xs: 1, md: 1.5 }, transition: '0.2s' }}>

                        <FormControlLabel value={method.value} disabled={isPending}
                            control={<Radio size='small' />}
                            sx={{ m: 0, width: '100%', alignItems: 'flex-start', '& .MuiFormControlLabel-label': { flex: 1, minWidth: 0 } }}
                            label={
                                <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 1, py: 0.5 }}>

                                    <Box sx={{ minWidth: 0 }}>
                                        <Typography variant='body2' sx={{ fontWeight: 600, mb: 0.5 }}>
                                            {method.title}
                                        </Typography>

                                        <Typography variant='caption' color='text.secondary'>
                                            {method.description}
                                        </Typography>
                                    </Box>

                                    <Box sx={{bgcolor: 'background.soft', color: 'primary.main',
                                        borderRadius: 1, p: 1, display: 'flex', flexShrink: 0
                                    }}>
                                        {method.icon}
                                    </Box>

                                </Box>
                            }/>

                    </Box>
                ))}

            </RadioGroup>

        </Paper>
    )
}