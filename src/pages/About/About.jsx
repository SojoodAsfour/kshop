import React from 'react'
import Box from '@mui/material/Box';
import { Breadcrumbs, Typography } from '@mui/material';
import PageContainer from '../../components/ui/PageContainer';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import NavigateNextIcon from '@mui/icons-material/NavigateNext';
import NavigateBeforeIcon from '@mui/icons-material/NavigateBefore';
import AboutHero from '../../components/About/AboutHero';
import AboutValues from '../../components/About/AboutValues';
import ShoppingSteps from '../../components/About/ShoppingSteps';

export default function About() {

    const { t, i18n } = useTranslation();

    return (
        <PageContainer>
            <Box sx={{
                pt: { xs: 4, md: 5 },
                pb: { xs: 5, md: 8 },
            }}>

                <Breadcrumbs separator={i18n.language === 'ar' ? <NavigateBeforeIcon fontSize='small' /> : <NavigateNextIcon fontSize='small' />}
                    aria-label={t('productDetails.breadcrumbs')} sx={{ mb: 3 }}>

                    <Typography component={Link} to="/" variant='body2'
                        sx={{ color: 'text.secondary', textDecoration: 'none', '&:hover': { color: 'primary.main' } }}>
                        {t('nav.home')}
                    </Typography>

                    <Typography variant='body2' color='primary.main' aria-current='page'>
                        {t('about.title')}
                    </Typography>

                </Breadcrumbs>

                <AboutHero />

                <AboutValues />

                <ShoppingSteps />

            </Box>
        </PageContainer>
    )
}