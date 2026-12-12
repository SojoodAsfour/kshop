import React from 'react'
import { Box, Container, Typography } from '@mui/material'
import { Link } from 'react-router-dom';
import CustomButton from '../ui/CustomButton';
import { motion } from 'motion/react';
import { useTranslation } from 'react-i18next';
import { useState } from 'react';
import { IconButton } from '@mui/material';
import ChevronLeftIcon from '@mui/icons-material/ChevronLeft';
import ChevronRightIcon from '@mui/icons-material/ChevronRight';


export default function HeroSection({ banners = [] }) {

    const { t, i18n } = useTranslation();
    const [activeIndex, setActiveIndex] = useState(0);
    console.log('Hero Banners:', banners);

    const activeBanner = banners[activeIndex] || banners[0];

    const handleNext = () => {
        setActiveIndex((prev) => (prev + 1) % banners.length);
    };
    const handlePrevious = () => {
        setActiveIndex((prev) => (prev - 1 + banners.length) % banners.length);
    };
    if (!activeBanner) {
        return null;
    }

    const bannerLink = activeBanner.linkType === 'Category' ? `/shop?categoryId=${activeBanner.linkValue}` : '/shop';

    return (
        <Box sx={{ bgcolor: 'background.soft', py: { xs: 4, md: 5 } }}>
            <Container maxWidth="lg">
                <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', md: '1.2fr 0.8fr' }, gap: { xs: 4, md: 6 }, alignItems: 'center' }}>

                    <Box key={`text-${activeBanner.id}`} component={motion.div} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
                        <Typography variant="overline" sx={{ color: 'primary.main' }}>
                            {t('hero.newCollection')}
                        </Typography>
                        <Typography variant="h1" sx={{ fontSize: { xs: '2rem', md: '3rem' }, mb: 2, maxWidth: '550px', lineHeight: 1, }}>
                            {activeBanner.title}
                        </Typography>
                        <Typography variant="body2" color="text.secondary">
                            {activeBanner.subtitle}
                        </Typography>
                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mt: 3, flexWrap: 'wrap' }} >
                            <CustomButton component={Link} to={bannerLink} fullWidth={false} sx={{ borderRadius: 1, textTransform: 'none', px: 3, py: 1 }}>
                                {t('hero.shopNow')}
                            </CustomButton>
                            <CustomButton component={Link} to="/categories" variant="text" color="inherit" fullWidth={false}
                                sx={{ color: 'text.primary', textTransform: 'none', fontSize: '0.75rem' }}>
                                {t('hero.viewCatalog')} →
                            </CustomButton>
                        </Box>
                    </Box>
                    <Box key={`image-${activeBanner.id}`} sx={{ bgcolor: 'background.paper', p: 2, border: 1, borderColor: 'divider', maxWidth: 420, width: '100%', mx: 'auto' }} component={motion.div} initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.2 }}>
                        <Box component="img" src={activeBanner.image} alt={activeBanner.title} sx={{ width: '100%', height: { xs: 220, md: 280 }, objectFit: 'contain', display: 'block' }} />
                    </Box>
                </Box>
                {banners.length > 1 && (
                    <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 1, mt: 3 }}>

                        <IconButton onClick={handlePrevious} color="primary" aria-label={i18n.language === 'ar' ? 'السابق' : 'Previous banner'}>
                            {i18n.language === 'ar' ? <ChevronRightIcon /> : <ChevronLeftIcon />}
                        </IconButton>

                        {banners.map((banner, index) => (
                            <Box key={banner.id}  component="button" type="button" onClick={() => setActiveIndex(index)} aria-label={`${i18n.language === 'ar' ? 'عرض' : 'Show'} ${banner.title}`} aria-pressed={activeBanner.id === banner.id} sx={{
                                    width: activeBanner.id === banner.id ? 24 : 8, height: 8,
                                    p: 0, border: 0, borderRadius: 5, bgcolor: activeBanner.id === banner.id ? 'primary.main' : 'divider',
                                    cursor: 'pointer', transition: 'all 0.3s'
                                }}
                            />
                        ))}
                        <IconButton onClick={handleNext} color="primary" aria-label={i18n.language === 'ar' ? 'التالي' : 'Next banner'}>
                            {i18n.language === 'ar' ? <ChevronLeftIcon /> : <ChevronRightIcon />}
                        </IconButton>
                    </Box>
                )}
            </Container>
        </Box>
    )
}