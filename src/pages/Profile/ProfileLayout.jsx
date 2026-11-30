import React from 'react'
import { Box } from '@mui/system';
import { Outlet } from 'react-router-dom';
import PageContainer from '../../components/ui/PageContainer';
import useProfile from '../../hooks/useProfile';
import { CircularProgress } from '@mui/material';
import { Alert } from '@mui/material';
import { useTranslation } from 'react-i18next';
import ProfileHeader from '../../components/Profile/ProfileHeader';
import ProfileUserCard from '../../components/Profile/ProfileUserCard';
import ProfileSidebar from '../../components/Profile/ProfileSidebar';

export default function ProfileLayout() {

    const { t } = useTranslation();
    const { data, isPending, isError } = useProfile();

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
                    <Alert severity="error">{t('profile.fetchError')}</Alert>
                </Box>
            </PageContainer>
        )
    }

    return (
        <PageContainer>
            <Box sx={{ pt: { xs: 3, sm: 4, md: 5 }, pb: { xs: 3, sm: 5, md: 8 } }}>
                <ProfileHeader />
                <Box sx={{display: 'grid', gridTemplateColumns: { xs: 'minmax(0, 1fr)', md: 'minmax(0, 1fr) minmax(0, 2fr)' },gap: { xs: 2, md: 3 }, alignItems: 'start' }}>
                    <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2, minWidth: 0 }}>
                        <ProfileUserCard profile={data} />
                        <ProfileSidebar />
                    </Box>
                    <Box sx={{ minWidth: 0 }}>
                        <Outlet context={data} />
                    </Box>

                </Box>

            </Box>
        </PageContainer>
    )
}