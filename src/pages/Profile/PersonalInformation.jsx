import React from 'react'
import { Box, Paper, Typography, TextField, Divider } from '@mui/material';
import { useOutletContext } from 'react-router-dom';
import { useTranslation } from 'react-i18next';

export default function PersonalInformation() {

    const { t } = useTranslation();
    const profile = useOutletContext();

    return (
        <Paper sx={{  p: { xs: 2, sm: 3, md: 4 }, bgcolor: 'background.paper', border: 1, borderColor: 'divider', borderRadius: 2, boxShadow: 1 }}>

            <Typography variant='overline' color='primary.main' sx={{ fontWeight: 600 }}>
                {t('profile.accountDetails')}
            </Typography>
            <Typography variant='h4' sx={{ fontSize: { xs: '1.3rem', md: '1.8rem' }, mb: 1 }}>
                {t('profile.personalInformation')}
            </Typography>
            <Typography variant='body2' color='text.secondary'>
                {t('profile.personalDescription')}
            </Typography>
            <Divider sx={{ my: 3 }} />
            <Box sx={{ display: 'grid', gridTemplateColumns: { xs: 'minmax(0, 1fr)', sm: 'repeat(2, minmax(0, 1fr))' }, gap: 3 }}>
                <TextField label={t('profile.fullName')} value={profile?.fullName || ''} fullWidth slotProps={{ input: { readOnly: true } }} />
                <TextField label={t('profile.email')} value={profile?.email || ''} fullWidth slotProps={{ input: { readOnly: true } }} />
                <TextField label={t('profile.phoneNumber')} value={profile?.phoneNumber || t('profile.notSpecified')} fullWidth slotProps={{ input: { readOnly: true } }} />
                <TextField label={t('profile.city')} value={profile?.city || t('profile.notSpecified')} fullWidth slotProps={{ input: { readOnly: true } }} />
            </Box>

        </Paper>
    )
}