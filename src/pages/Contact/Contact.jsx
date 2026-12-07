import React from 'react'
import Box from '@mui/material/Box';
import { Breadcrumbs, Typography } from '@mui/material';
import PageContainer from '../../components/ui/PageContainer';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import NavigateNextIcon from '@mui/icons-material/NavigateNext';
import NavigateBeforeIcon from '@mui/icons-material/NavigateBefore';
import ContactInfo from '../../components/Contact/ContactInfo';
import ContactFAQ from '../../components/Contact/ContactFAQ';

export default function Contact() {

    const { t, i18n } = useTranslation();

    return (
        <PageContainer>
            <Box sx={{  pt: { xs: 4, md: 5 },pb: { xs: 5, md: 8 }, }}>
                <Breadcrumbs separator={i18n.language === 'ar' ? <NavigateBeforeIcon fontSize='small' /> : <NavigateNextIcon fontSize='small' />}
                    aria-label={t('productDetails.breadcrumbs')} sx={{ mb: 3 }}>
                    <Typography component={Link} to="/" variant='body2'
                        sx={{ color: 'text.secondary', textDecoration: 'none', '&:hover': { color: 'primary.main' } }}>
                        {t('nav.home')}
                    </Typography>

                    <Typography variant='body2' color='primary.main' aria-current='page'>
                        {t('contact.title')}
                    </Typography>

                </Breadcrumbs>

                <Box sx={{ textAlign: 'center', py: { xs: 3, md: 5 } }}>
                    <Typography variant='overline' color='primary'>
                        {t('contact.subtitle')}
                    </Typography>
                    <Typography variant='h2' sx={{ mb: 2 }}>
                        {t('contact.heading')}
                    </Typography>
                    <Typography variant='body2' color='text.secondary' sx={{ maxWidth: 550, mx: 'auto' }}>
                        {t('contact.description')}
                    </Typography>
                </Box>
                <ContactInfo />
                <ContactFAQ />
            </Box>
        </PageContainer>
    )
}