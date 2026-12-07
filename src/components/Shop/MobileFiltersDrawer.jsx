import React from 'react'
import Box from '@mui/material/Box';
import { Drawer, IconButton, Button } from '@mui/material';
import TuneIcon from '@mui/icons-material/Tune';
import CloseIcon from '@mui/icons-material/Close';
import { useTranslation } from 'react-i18next';
import { useState } from 'react';
import ProductFilters from './ProductFilters';

export default function MobileFiltersDrawer({ filters, onFilterChange, onApplyFilters, onClearFilters }) {

    const { t, i18n } = useTranslation();
    const [open, setOpen] = useState(false);
    const handleApplyFilters = () => {
        onApplyFilters();
        setOpen(false);
    }
    return (
        <Box sx={{ display: { xs: 'block', md: 'none' }, mb: 2 }}>

            <Button variant='outlined' fullWidth startIcon={<TuneIcon />} onClick={() => setOpen(true)} >  {t('products.filters')}</Button>
            <Drawer anchor={i18n.language === 'ar' ? 'right' : 'left'}
                open={open} onClose={() => setOpen(false)} slotProps={{
                    paper: {
                        sx: {
                            width: '320px',
                            maxWidth: '90vw',
                            bgcolor: 'background.default',
                            p: 2
                        }
                    }
                }}
            >
                <Box sx={{ display: 'flex', justifyContent: 'flex-end', mb: 1 }}>
                    <IconButton onClick={() => setOpen(false)}>
                        <CloseIcon />
                    </IconButton>
                </Box>
                <ProductFilters filters={filters} onFilterChange={onFilterChange} onApplyFilters={handleApplyFilters} onClearFilters={onClearFilters} />
            </Drawer>
        </Box>
    )
}