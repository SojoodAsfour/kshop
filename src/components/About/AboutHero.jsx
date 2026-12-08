import React from 'react'
import Box from '@mui/material/Box';
import { Typography } from '@mui/material';
import CustomButton from '../ui/CustomButton';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import ShoppingBagOutlinedIcon from '@mui/icons-material/ShoppingBagOutlined';

export default function AboutHero() {
    const { t } = useTranslation();
    return (
        <Box sx={{ display: 'grid', gap: { xs: 3, md: 6 }, alignItems: 'center',
            gridTemplateColumns: {
                xs: 'minmax(0, 1fr)',
                md: 'repeat(2, minmax(0, 1fr))'
            },
            py: { xs: 3, md: 5 }
        }}>

            <Box>
                <Typography variant='overline' color='primary'>
                    {t('about.hero.subtitle')}
                </Typography>
                <Typography variant='h2'>
                    {t('about.hero.heading')}
                </Typography>
                <Typography variant='h2' color='primary.main' sx={{ mb: 3 }}>
                    {t('about.hero.highlight')}
                </Typography>
                <Typography variant='body2' color='text.secondary' sx={{ mb: 4, maxWidth: 500, lineHeight: 1.8 }}>
                    {t('about.hero.description')}
                </Typography>
                <CustomButton component={Link} to="/shop" fullWidth={false}>
                    {t('about.hero.exploreShop')}
                </CustomButton>

            </Box>
            <Box sx={{bgcolor: 'secondary.main', borderRadius: 2,
                minHeight: { xs: 240, md: 340 }, p: 4,
                display: 'flex', flexDirection: 'column',
                alignItems: 'center', justifyContent: 'center',
                textAlign: 'center', gap: 2,
                position: 'relative', overflow: 'hidden',
                isolation: 'isolate',
                '&::after': {
                    content: '""',
                    position: 'absolute',
                    width: { xs: 120, md: 200 },
                    height: { xs: 120, md: 200 },
                    borderRadius: '50%',
                    bgcolor: 'background.footer',
                    insetInlineEnd: { xs: -50, md: -80 },
                    bottom: { xs: -50, md: -80 },
                    pointerEvents: 'none',
                    zIndex: -1
                }
            }}>

                <Box sx={{ bgcolor: 'background.paper', width: 90, height: 90,borderRadius: '50%', display: 'flex',alignItems: 'center', justifyContent: 'center'  }}>
                    <ShoppingBagOutlinedIcon sx={{ color: 'primary.main', fontSize: 45 }} />
                </Box>
                <Typography variant='h2' color='primary.main'>
                    Kashop
                </Typography>
                <Typography variant='overline' color='text.secondary'>
                    {t('about.hero.tagline')}
                </Typography>
            </Box>
        </Box>
    )
}