import React from 'react'
import { Box } from '@mui/system';
import { Outlet } from 'react-router-dom';
import PageContainer from '../../components/ui/PageContainer';
import useProfile from '../../hooks/useProfile';
import { useTranslation } from 'react-i18next';
import ProfileHeader from '../../components/Profile/ProfileHeader';
import ProfileUserCard from '../../components/Profile/ProfileUserCard';
import ProfileSidebar from '../../components/Profile/ProfileSidebar';
import LoadingState from '../../components/ui/LoadingState';
import ErrorState from '../../components/ui/ErrorState';

export default function ProfileLayout() {

    const { t } = useTranslation();
    const { data, isPending, isError } = useProfile();

    if (isPending) {
        return <LoadingState />
    }

    if (isError) {
        return <ErrorState message={t('profile.fetchError')} />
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