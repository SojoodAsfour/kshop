import React from 'react'
import Box from '@mui/material/Box';
import { CardActionArea, Typography } from '@mui/material';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import LocalShippingOutlinedIcon from '@mui/icons-material/LocalShippingOutlined';
import PersonOutlinedIcon from '@mui/icons-material/PersonOutlined';
import ShoppingBagOutlinedIcon from '@mui/icons-material/ShoppingBagOutlined';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';

export default function ContactInfo() {

    const { t, i18n } = useTranslation();

    const supportItems = [
        {
            icon: LocalShippingOutlinedIcon,
            title: t('contact.orderSupport'),
            description: t('contact.orderDescription'),
            button: t('contact.viewOrders'),
            path: '/profile/orders'
        },
        {
            icon: PersonOutlinedIcon,
            title: t('contact.accountSupport'),
            description: t('contact.accountDescription'),
            button: t('contact.myAccount'),
            path: '/profile'
        },
        {
            icon: ShoppingBagOutlinedIcon,
            title: t('contact.shoppingSupport'),
            description: t('contact.shoppingDescription'),
            button: t('contact.exploreShop'),
            path: '/shop'
        }
    ];

    return (
        <Box sx={{display: 'grid', gap: 3, gridTemplateColumns: {
                xs: 'repeat(1, minmax(0, 1fr))',
                sm: 'repeat(2, minmax(0, 1fr))',
                md: 'repeat(3, minmax(0, 1fr))'
            }
        }}>

            {supportItems.map((item) => (
                <CardActionArea key={item.path} component={Link} to={item.path}
                    sx={{ bgcolor: 'secondary.main', borderRadius: 2,
                        p: { xs: 3, md: 4 }, display: 'flex',
                        flexDirection: 'column', alignItems: 'center',
                        textAlign: 'center', gap: 2, height: '100%',
                        color: 'text.primary', overflow: 'hidden'
                    }}>

                    <Box sx={{
                        bgcolor: 'background.paper', width: 56, height: 56,
                        borderRadius: '50%', display: 'flex',
                        alignItems: 'center', justifyContent: 'center'
                    }}>
                        <item.icon sx={{ color: 'primary.main', fontSize: 28 }} />
                    </Box>

                    <Typography variant='h5'>
                        {item.title}
                    </Typography>

                    <Typography variant='body2' color='text.secondary' sx={{ flexGrow: 1 }}>
                        {item.description}
                    </Typography>

                    <Box sx={{
                        display: 'flex', alignItems: 'center', gap: 1,
                        color: 'primary.main', py: 0.75, px: 1
                    }}>

                        <Typography sx={{ fontSize: '0.75rem', fontWeight: 600 }}>
                            {item.button}
                        </Typography>
                        {i18n.language === 'ar' ? <ArrowBackIcon fontSize='small' /> : <ArrowForwardIcon fontSize='small' />}
                    </Box>
                </CardActionArea>
            ))}
        </Box>
    )
}