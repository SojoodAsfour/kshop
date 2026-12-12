import React from 'react'
import Box from '@mui/material/Box';
import { Alert, CircularProgress, Typography } from '@mui/material';
import { useCategories } from '../../hooks/UseCategories';
import { Button, Divider, Radio, RadioGroup, FormControlLabel, TextField, Rating } from '@mui/material';
import CustomButton from '../ui/CustomButton';
import { useTranslation } from 'react-i18next';
import TuneIcon from '@mui/icons-material/Tune';
import { useState } from 'react';
import { Collapse, ButtonBase } from '@mui/material';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';

export default function ProductFilters({ filters, onFilterChange, onApplyFilters, onClearFilters }) {

    const { data, isPending, isError } = useCategories();
    const { t } = useTranslation();

    const [openCategories, setOpenCategories] = useState(false);
    const [openPrice, setOpenPrice] = useState(false);
    const [openRating, setOpenRating] = useState(false);

    const isInvalidPrice = (filters.minPrice !== '' && Number(filters.minPrice) < 0) ||
        (filters.maxPrice !== '' && Number(filters.maxPrice) < 0) ||
        (filters.minPrice !== '' && filters.maxPrice !== '' && Number(filters.minPrice) > Number(filters.maxPrice));

    if (isPending) {
        return (
            <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
                <CircularProgress />
            </Box>
        )
    }

    if (isError) {
        return (
            <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
                <Alert severity="error">{t('categories.fetchError')}</Alert>
            </Box>
        )
    }

    return (
        <Box sx={{
            bgcolor: 'background.paper', border: 1, borderColor: 'divider',
            borderRadius: 2, p: 3, display: 'flex', flexDirection: 'column', gap: 3
        }}>

            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 1 }}>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                    <TuneIcon color='primary' fontSize='small' />
                    <Typography variant='h6' sx={{ fontWeight: 600 }}>
                        {t('products.filters')}
                    </Typography>
                </Box>

                <Button onClick={onClearFilters} sx={{ fontSize: '0.75rem', minWidth: 0, p: 0 }}>
                    {t('products.clearAll')}
                </Button>
            </Box>
            <Divider />
            <Box>
                <ButtonBase onClick={() => setOpenCategories(!openCategories)} aria-expanded={openCategories}
                    sx={{ width: '100%', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>

                    <Typography variant='subtitle1' sx={{ fontWeight: 600 }}>
                        {t('categories.title')}
                    </Typography>

                    <ExpandMoreIcon sx={{
                        color: 'text.secondary',
                        transform: openCategories ? 'rotate(180deg)' : 'rotate(0deg)',
                        transition: 'transform 0.3s'
                    }} />
                </ButtonBase>

                <Collapse in={openCategories}>
                    <RadioGroup value={filters.categoryId}
                        onChange={(e) => onFilterChange('categoryId', e.target.value)} sx={{ mt: 1 }}>

                        <FormControlLabel value='' control={<Radio size='small' />}
                            label={t('products.allCategories')}
                        />

                        {data?.map((category) => (
                            <FormControlLabel key={category.id} value={String(category.id)}
                                control={<Radio size='small' />}
                                label={category.name}
                            />
                        ))}

                    </RadioGroup>
                </Collapse>
            </Box>
            <Divider />
            <Box>
                <ButtonBase onClick={() => setOpenPrice(!openPrice)} aria-expanded={openPrice}
                    sx={{ width: '100%', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>

                    <Typography variant='subtitle1' sx={{ fontWeight: 600 }}>
                        {t('products.priceRange')}
                    </Typography>

                    <ExpandMoreIcon sx={{
                        color: 'text.secondary',
                        transform: openPrice ? 'rotate(180deg)' : 'rotate(0deg)',
                        transition: 'transform 0.3s'
                    }} />
                </ButtonBase>

                <Collapse in={openPrice || isInvalidPrice}>
                    <Box sx={{ display: 'flex', gap: 1, mt: 2 }}>

                        <TextField
                            fullWidth
                            size='small'
                            type='number'
                            label={t('products.minPrice')}
                            value={filters.minPrice}
                            onChange={(e) => onFilterChange('minPrice', e.target.value)}
                            error={isInvalidPrice}
                            slotProps={{ htmlInput: { min: 0 } }}
                        />

                        <TextField
                            fullWidth
                            size='small'
                            type='number'
                            label={t('products.maxPrice')}
                            value={filters.maxPrice}
                            onChange={(e) => onFilterChange('maxPrice', e.target.value)}
                            error={isInvalidPrice}
                            slotProps={{ htmlInput: { min: 0 } }}
                        />

                    </Box>

                    {isInvalidPrice && <Typography variant='caption' color='error' sx={{ display: 'block', mt: 1 }}>
                        {t('products.invalidPriceRange')}
                    </Typography>}
                </Collapse>
            </Box>

            <Divider />

            <Box>
                <ButtonBase onClick={() => setOpenRating(!openRating)} aria-expanded={openRating}
                    sx={{ width: '100%', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>

                    <Typography variant='subtitle1' sx={{ fontWeight: 600 }}>
                        {t('products.rating')}
                    </Typography>

                    <ExpandMoreIcon sx={{
                        color: 'text.secondary',
                        transform: openRating ? 'rotate(180deg)' : 'rotate(0deg)',
                        transition: 'transform 0.3s'
                    }} />
                </ButtonBase>

                <Collapse in={openRating}>
                    <RadioGroup value={filters.rate}
                        onChange={(e) => onFilterChange('rate', e.target.value)} sx={{ mt: 1 }}>

                        <FormControlLabel value='' control={<Radio size='small' />}
                            label={t('products.allRatings')}
                        />

                        {[5, 4, 3, 2, 1].map((rate) => (
                            <FormControlLabel key={rate} value={String(rate)}
                                control={<Radio size='small' />}
                                label={<Rating value={rate} readOnly size='small' sx={{ color: 'primary.main' }} />}
                            />
                        ))}

                    </RadioGroup>
                </Collapse>
            </Box>
            <CustomButton onClick={onApplyFilters} disabled={isInvalidPrice}>
                {t('products.applyFilters')}
            </CustomButton>

        </Box>
    )
}