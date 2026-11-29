import React from 'react'
import { Box, Typography, Breadcrumbs } from '@mui/material';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';

export default function ProfileHeader() {

    const { t } = useTranslation();

    return (
        <Box sx={{ mb: { xs: 3, md: 5 } }}>

            <Breadcrumbs sx={{ mb: 2, fontSize: '0.75rem' }}>

                <Typography component={Link} to='/home' color='text.secondary' sx={{
                    textDecoration: 'none', fontSize: 'inherit',
                    '&:hover': { color: 'primary.main' }
                }}>
                    {t('profile.home')}
                </Typography>

                <Typography color='primary.main' sx={{ fontSize: 'inherit', fontWeight: 600 }}>
                    {t('profile.account')}
                </Typography>

            </Breadcrumbs>

            <Box sx={{ bgcolor: 'background.soft', borderRadius: 2,  p: { xs: 2, sm: 3, md: 5 } }}>

                <Typography variant='overline' color='primary.main' sx={{ letterSpacing: 2, fontWeight: 600 }}>
                    {t('profile.account')}
                </Typography>

                <Typography variant='h3' sx={{ fontSize: { xs: '1.5rem', sm: '2rem', md: '2.5rem' }, mb: 1 }}>
                    {t('profile.title')}
                </Typography>

                <Typography variant='body2' color='text.secondary' sx={{ maxWidth: 500 }}>
                    {t('profile.description')}
                </Typography>

            </Box>

        </Box>
    )
}