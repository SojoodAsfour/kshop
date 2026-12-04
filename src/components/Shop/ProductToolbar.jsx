import React from 'react'
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import TextField from '@mui/material/TextField';
import { MenuItem, InputAdornment } from '@mui/material';
import SearchIcon from '@mui/icons-material/Search';
import { useTranslation } from 'react-i18next';

export default function ProductToolbar({ search, onSearchChange, sort, onSortChange, totalCount, visibleCount }) {

    const { t } = useTranslation();
    return (
        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2, mb: 3 }}>

            <TextField fullWidth size='small' placeholder={t('products.searchPlaceholder')}
                value={search}
                onChange={(e) => onSearchChange(e.target.value)}
                slotProps={{
                    input: {
                        startAdornment: (
                            <InputAdornment position='start'>
                                <SearchIcon color='action' />
                            </InputAdornment>
                        )
                    }
                }}
                sx={{ bgcolor: 'background.paper' }}
            />
            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexDirection: { xs: 'column', sm: 'row' }, gap: 2 }}>

                <Typography variant='body2' color='text.secondary'>
                    {t('products.resultsCount', { count: visibleCount, total: totalCount })}
                </Typography>

                <TextField select size='small' value={sort} onChange={(e) => onSortChange(e.target.value)} sx={{ minWidth: { xs: '100%', sm: 220 }, bgcolor: 'background.paper' }}>
                    <MenuItem value='default'>{t('products.defaultSort')}</MenuItem>
                    <MenuItem value='name-true'>{t('products.nameAsc')}</MenuItem>
                    <MenuItem value='name-false'>{t('products.nameDesc')}</MenuItem>
                    <MenuItem value='price-true'>{t('products.priceAsc')}</MenuItem>
                    <MenuItem value='price-false'>{t('products.priceDesc')}</MenuItem>
                    <MenuItem value='rate-false'>{t('products.rateDesc')}</MenuItem>
                    <MenuItem value='rate-true'>{t('products.rateAsc')}</MenuItem>
                </TextField>
            </Box>
        </Box>
    )
}