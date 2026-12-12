import React from 'react'
import Chip from '@mui/material/Chip';
import Card from '@mui/material/Card';
import { CardContent, Box, Typography } from '@mui/material';
import { CardActionArea } from '@mui/material';
import CategoryOutlinedIcon from '@mui/icons-material/CategoryOutlined';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';

export default function CategoryItem({ category, index }) {
    const { t } = useTranslation();
    return (

        <Card sx={{
            bgcolor: 'secondary.main', boxShadow: 'none', borderRadius: 2, position: 'relative', overflow: 'hidden',
            height: '100%',
            '&::after': {
                content: '""',
                position: 'absolute',
                width: 90,
                height: 90,
                borderRadius: '50%',
                bgcolor: 'background.footer',
                insetInlineEnd: -35,
                bottom: -35,
                pointerEvents: 'none'
            }
        }}>

            <CardActionArea component={Link} to={`/shop?categoryId=${category.id}`} sx={{ height: '100%' }}>
                <CardContent sx={{ minHeight: 210, display: 'flex', flexDirection: 'column', justifyContent: 'space-between', gap: 2 }}>
                    <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                        <Typography variant="caption" color="text.secondary">
                            {String(index + 1).padStart(2, '0')}
                        </Typography>

                        <Box sx={{ bgcolor: 'background.paper', width: 36, height: 36, borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                            <CategoryOutlinedIcon sx={{ color: 'primary.main', fontSize: 18 }} />
                        </Box>
                    </Box>

                    <Box component="img" src={category.image} alt={category.name} sx={{
                        width: '100%',
                        aspectRatio: '4 / 3', objectFit: 'contain', borderRadius: 2, bgcolor: 'background.paper', display: 'block'
                    }} />

                    <Box>
                        <Chip label={category.name} sx={{ bgcolor: 'transparent', justifyContent: 'flex-start', height: 'auto', maxWidth: '100%', '& .MuiChip-label': { whiteSpace: 'normal', overflowWrap: 'anywhere', textAlign: 'start' } }} />
                        <Typography variant="caption" sx={{ display: 'block', color: 'text.secondary', mt: 0.5 }}>
                            {t('categories.exploreCollection')}
                        </Typography>
                    </Box>
                </CardContent>
            </CardActionArea>
        </Card>
    )
}