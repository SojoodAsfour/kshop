import React from 'react'
import Box from '@mui/material/Box';
import { Button, Chip } from '@mui/material';
import { useCategories } from '../../hooks/UseCategories';
import { useTranslation } from 'react-i18next';

export default function ActiveFilterChips({ filters, onRemoveFilter, onClearFilters }) {

    const { t } = useTranslation();
    const { data } = useCategories();
    const selectedCategory = data?.find((category) => String(category.id) === filters.categoryId);
    const activeFilters = [
        {
            name: 'categoryId',
            value: filters.categoryId,
            label: selectedCategory?.name || filters.categoryId
        },
        {
            name: 'minPrice',
            value: filters.minPrice,
            label: `${t('products.minPrice')}: ${filters.minPrice}`
        },
        {
            name: 'maxPrice',
            value: filters.maxPrice,
            label: `${t('products.maxPrice')}: ${filters.maxPrice}`
        },
        {
            name: 'rate',
            value: filters.rate,
            label: `${t('products.rating')}: ${filters.rate} ★ ${Number(filters.rate) < 5 ? t('products.ratingAndUp') : ''}`.trim()
        }
    ].filter((filter) => filter.value !== '');
    if (activeFilters.length === 0) {
        return null;
    }
    return (
        <Box sx={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 1, mb: 3 }}>
            {activeFilters.map((filter) => (
                <Chip key={filter.name}
                    label={filter.label}
                    onDelete={() => onRemoveFilter(filter.name)}
                    color='primary'
                    variant='outlined'
                    size='small'
                />
            ))}
            <Button onClick={onClearFilters} sx={{ fontSize: '0.75rem', minWidth: 0 }}>
                {t('products.clearAll')}
            </Button>
        </Box>
    )
}