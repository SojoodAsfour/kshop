import React from 'react'
import { Box, Paper, Typography, Avatar, Divider } from '@mui/material';
import { useTranslation } from 'react-i18next';
import Inventory2OutlinedIcon from '@mui/icons-material/Inventory2Outlined';

export default function ProfileUserCard({ profile }) {

    const { t } = useTranslation();

    const initials = profile?.fullName?.trim().split(/\s+/).slice(0, 2).map((name) => name.charAt(0)).join('').toUpperCase();

    return (
        <Paper sx={{
            p: { xs: 2, md: 3 }, bgcolor: 'background.paper',
            border: 1, borderColor: 'divider', borderRadius: 2, boxShadow: 1
        }}>

            <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center', gap: 1 }}>

                <Avatar sx={{ width: { xs: 70, md: 90 }, height: { xs: 70, md: 90 },
                    bgcolor: 'background.soft', color: 'primary.main',
                    fontSize: { xs: '1.5rem', md: '2rem' }, fontWeight: 600, mb: 1
                }}>
                    {initials}
                </Avatar>

                <Typography variant='h5' sx={{ fontSize: { xs: '1rem', md: '1.2rem' }, overflowWrap: 'anywhere', maxWidth: '100%' }}>
                    {profile?.fullName}
                </Typography>

                <Typography variant='body2' color='text.secondary' sx={{ fontSize: '0.8rem', overflowWrap: 'anywhere', maxWidth: '100%' }}>
                    {profile?.email}
                </Typography>

            </Box>

            <Divider sx={{ my: 2 }} />

            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>

                <Inventory2OutlinedIcon sx={{ color: 'primary.main', fontSize: 22 }} />

                <Typography variant='body2' color='text.secondary' sx={{ flex: 1 }}>
                    {t('profile.totalOrders')}
                </Typography>

                <Typography variant='h6' color='primary.main' sx={{ fontWeight: 600 }}>
                    {profile?.orders?.length || 0}
                </Typography>

            </Box>

        </Paper>
    )
}