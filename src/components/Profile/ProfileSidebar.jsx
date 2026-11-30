import React from 'react'
import { List, ListItemButton, Paper, Typography } from '@mui/material';
import { NavLink } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import PersonOutlineIcon from '@mui/icons-material/PersonOutlined';
import Inventory2OutlinedIcon from '@mui/icons-material/Inventory2Outlined';
import MailOutlineIcon from '@mui/icons-material/MailOutlined';
import LockOutlinedIcon from '@mui/icons-material/LockOutlined';
import ChevronRightIcon from '@mui/icons-material/ChevronRight';
import ChevronLeftIcon from '@mui/icons-material/ChevronLeft';

export default function ProfileSidebar() {

    const { t, i18n } = useTranslation();

    const links = [
        { path: '/profile', label: 'profile.personalInformation', icon: PersonOutlineIcon, end: true },
        { path: '/profile/orders', label: 'profile.myOrders', icon: Inventory2OutlinedIcon },
        { path: '/profile/change-email', label: 'profile.changeEmail', icon: MailOutlineIcon },
        { path: '/profile/change-password', label: 'profile.changePassword', icon: LockOutlinedIcon }
    ];

    return (
        <Paper sx={{ p: { xs: 1.5, md: 2 }, bgcolor: 'background.paper', border: 1, borderColor: 'divider', borderRadius: 2, boxShadow: 1 }}>
            <Typography variant='overline' color='text.secondary' sx={{ px: 1, fontWeight: 600 }}>
                {t('profile.navigation')}
            </Typography>
            <List disablePadding sx={{ display: 'flex', flexDirection: 'column', gap: 1, mt: 1 }}>

                {links.map((link) => (
                    <ListItemButton key={link.path} component={NavLink} to={link.path} end={link.end} sx={{ display: 'flex', alignItems: 'center', gap: 1.5,
                        p: 1.5, borderRadius: 1.5, textDecoration: 'none',
                        color: 'text.secondary', transition: 'all 0.2s ease',
                        '&:hover': {
                            bgcolor: 'background.soft',
                            color: 'primary.main'
                        },
                        '&.active': {
                            bgcolor: 'background.soft',
                            color: 'primary.main',
                            fontWeight: 600
                        }
                    }}>

                        <link.icon sx={{ fontSize: 22 }} />

                        <Typography variant='body2' sx={{ flex: 1, fontWeight: 'inherit' }}>
                            {t(link.label)}
                        </Typography>

                        {i18n.dir() === 'rtl' ? <ChevronLeftIcon fontSize='small' /> : <ChevronRightIcon fontSize='small' />}

                    </ListItemButton>
                ))}

            </List>
        </Paper>
    )
}