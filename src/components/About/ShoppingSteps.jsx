import React from 'react'
import Box from '@mui/material/Box';
import { Typography } from '@mui/material';
import { useTranslation } from 'react-i18next';
import SearchOutlinedIcon from '@mui/icons-material/SearchOutlined';
import ShoppingCartOutlinedIcon from '@mui/icons-material/ShoppingCartOutlined';
import PaymentOutlinedIcon from '@mui/icons-material/PaymentOutlined';

export default function ShoppingSteps() {

    const { t } = useTranslation();

    const steps = [
        {
            number: '01',
            icon: SearchOutlinedIcon,
            title: t('about.steps.discover'),
            description: t('about.steps.discoverDescription')
        },
        {
            number: '02',
            icon: ShoppingCartOutlinedIcon,
            title: t('about.steps.select'),
            description: t('about.steps.selectDescription')
        },
        {
            number: '03',
            icon: PaymentOutlinedIcon,
            title: t('about.steps.checkout'),
            description: t('about.steps.checkoutDescription')
        }
    ];

    return (
        <Box sx={{ bgcolor: 'background.soft', borderRadius: 2, px: { xs: 3, md: 5 }, py: { xs: 4, md: 6 }, my: 3 }}>
            <Box sx={{ textAlign: 'center', mb: 5 }}>
                <Typography variant='overline' color='primary'>
                    {t('about.steps.subtitle')}
                </Typography>
                <Typography variant='h3'>
                    {t('about.steps.heading')}
                </Typography>
            </Box>
            <Box sx={{
                display: 'grid', gap: { xs: 4, md: 5 },
                gridTemplateColumns: {
                    xs: 'minmax(0, 1fr)',
                    md: 'repeat(3, minmax(0, 1fr))'
                }
            }}>

                {steps.map((item) => (
                    <Box key={item.number} sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center', gap: 2 }}>

                        <Box sx={{ position: 'relative' }}>
                            <Box sx={{ width: 80, height: 80, bgcolor: 'background.paper', border: 1, borderColor: 'divider', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                                <item.icon sx={{ color: 'primary.main', fontSize: 35 }} />
                            </Box>
                            <Box sx={{ position: 'absolute', top: -5, insetInlineEnd: -8, bgcolor: 'primary.main', color: 'primary.contrastText', width: 30, height: 30, borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                                <Typography variant='caption' sx={{ fontWeight: 600 }}>
                                    {item.number}
                                </Typography>
                            </Box>
                        </Box>
                        <Typography variant='h5'>
                            {item.title}
                        </Typography>
                        <Typography variant='body2' color='text.secondary' sx={{ maxWidth: 280, lineHeight: 1.8 }}>
                            {item.description}
                        </Typography>
                    </Box>
                ))}
            </Box>
        </Box>
    )
}