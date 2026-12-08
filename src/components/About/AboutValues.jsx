import React from 'react'
import Box from '@mui/material/Box';
import { Paper, Typography } from '@mui/material';
import { useTranslation } from 'react-i18next';
import CategoryOutlinedIcon from '@mui/icons-material/CategoryOutlined';
import SearchOutlinedIcon from '@mui/icons-material/SearchOutlined';
import TuneOutlinedIcon from '@mui/icons-material/TuneOutlined';

export default function AboutValues() {

    const { t } = useTranslation();
    const values = [
        {
            icon: CategoryOutlinedIcon,
            title: t('about.values.collections'),
            description: t('about.values.collectionsDescription')
        },
        {
            icon: SearchOutlinedIcon,
            title: t('about.values.shopping'),
            description: t('about.values.shoppingDescription')
        },
        {
            icon: TuneOutlinedIcon,
            title: t('about.values.personalization'),
            description: t('about.values.personalizationDescription')
        }
    ];

    return (
        <Box sx={{ py: { xs: 4, md: 6 } }}>
            <Box sx={{ textAlign: 'center', mb: 4 }}>
                <Typography variant='overline' color='primary'>
                    {t('about.values.subtitle')}
                </Typography>
                <Typography variant='h3'>
                    {t('about.values.heading')}
                </Typography>
            </Box>

            <Box sx={{ display: 'grid', gap: 3, gridTemplateColumns: {
                    xs: 'minmax(0, 1fr)',
                    sm: 'repeat(2, minmax(0, 1fr))',
                    md: 'repeat(3, minmax(0, 1fr))'
                }
            }}>

                {values.map((item, index) => (
                    <Paper key={index} elevation={0} sx={{ p: { xs: 3, md: 4 }, bgcolor: 'background.paper', border: 1, borderColor: 'divider', borderRadius: 2, display: 'flex', flexDirection: 'column',alignItems: 'center', textAlign: 'center', gap: 2 }}>
                        <Box sx={{width: 64, height: 64,  bgcolor: 'secondary.main',borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
                            <item.icon sx={{ color: 'primary.main', fontSize: 30 }} />
                        </Box>
                        <Typography variant='h5'>
                            {item.title}
                        </Typography>
                        <Typography variant='body2' color='text.secondary' sx={{ lineHeight: 1.8 }}>
                            {item.description}
                        </Typography>
                    </Paper>
                ))}
            </Box>
        </Box>
    )
}