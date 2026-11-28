import React from 'react'
import { Box, Typography, Breadcrumbs } from '@mui/material';
import { Link } from 'react-router-dom';
import HomeOutlinedIcon from '@mui/icons-material/HomeOutlined';
import { useTranslation } from 'react-i18next';
import { Stepper, Step, StepLabel } from '@mui/material';

export default function CheckoutHeader({ activeStep = 1 }) {
    const { t } = useTranslation();

    const steps = [
        t('checkout.bag'),
        t('checkout.shippingPayment'),
        t('checkout.confirmation')
    ];

    return (
        <Box sx={{ mb: { xs: 3, md: 4 } }}>

            <Breadcrumbs separator="/" sx={{ mb: 2, fontSize: '0.75rem' }}>
                <Box component={Link} to="/home" sx={{display: 'flex', alignItems: 'center', gap: 0.5,
                    color: 'text.secondary', textDecoration: 'none',
                    '&:hover': { color: 'primary.main' }
                }}>
                    <HomeOutlinedIcon sx={{ fontSize: 15 }} />
                    {t('nav.home')}
                </Box>

                <Box component={Link} to="/cart" sx={{color: 'text.secondary', textDecoration: 'none','&:hover': { color: 'primary.main' }}}>
                    {t('cart.breadcrumb')}
                </Box>

                <Typography sx={{ fontSize: '0.75rem', color: 'primary.main' }}>
                    {t('checkout.breadcrumb')}
                </Typography>
            </Breadcrumbs>

            <Box sx={{
                bgcolor: 'background.soft', borderRadius: 2,
                py: { xs: 2, md: 3 }, px: { xs: 0.5, sm: 2, md: 4 }
            }}>

                <Stepper activeStep={activeStep} alternativeLabel sx={{maxWidth: 750, mx: 'auto',
                    '& .MuiStepLabel-label': {
                        fontSize: { xs: '0.6rem', sm: '0.75rem' },
                        textTransform: 'uppercase', color: 'text.secondary',
                        mt: 1
                    },
                    '& .MuiStepLabel-label.Mui-active': {
                        color: 'primary.main', fontWeight: 600
                    },
                    '& .MuiStepLabel-label.Mui-completed': {
                        color: 'text.primary'
                    },
                    '& .MuiStepIcon-root': {
                        fontSize: { xs: 24, md: 30 }, color: 'divider'
                    },
                    '& .MuiStepIcon-root.Mui-active, & .MuiStepIcon-root.Mui-completed': {
                        color: 'primary.main'
                    },
                    '& .MuiStepIcon-text': {
                        fill: 'background.paper'
                    },
                    '& .MuiStepConnector-root': {
                        top: { xs: 12, md: 15 }
                    },
                    '& .MuiStepConnector-line': {
                        borderColor: 'divider'
                    },
                    '& .MuiStepConnector-root.Mui-active .MuiStepConnector-line, & .MuiStepConnector-root.Mui-completed .MuiStepConnector-line': {
                        borderColor: 'primary.main'
                    }
                }}>

                    {steps.map((step) => (
                        <Step key={step}>
                            <StepLabel>{step}</StepLabel>
                        </Step>
                    ))}

                </Stepper>

            </Box>

        </Box>
    )
}