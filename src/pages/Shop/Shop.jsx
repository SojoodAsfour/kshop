import React from 'react'
import Box from '@mui/material/Box';
import { Alert, Typography } from '@mui/material';
import { useProducts } from '../../hooks/UseProducts';
import ProductCard from '../../components/ui/ProductCard';
import PageContainer from '../../components/ui/PageContainer';
import { useTranslation } from 'react-i18next';
import { Breadcrumbs } from '@mui/material';
import { Link, useSearchParams } from 'react-router-dom';
import NavigateNextIcon from '@mui/icons-material/NavigateNext';
import NavigateBeforeIcon from '@mui/icons-material/NavigateBefore';
import { useState, useEffect } from 'react';
import ProductPagination from '../../components/Shop/ProductPagination';
import ProductToolbar from '../../components/Shop/ProductToolbar';
import useDebounce from '../../hooks/useDebounce';
import ProductFilters from '../../components/Shop/ProductFilters';
import ActiveFilterChips from '../../components/Shop/ActiveFilterChips';
import MobileFiltersDrawer from '../../components/Shop/MobileFiltersDrawer';
import LoadingState from '../../components/ui/LoadingState';
import ErrorState from '../../components/ui/ErrorState';
import { isInvalidPriceRange } from '../../validations/priceValidation';

const initialFilters = {
    categoryId: '',
    minPrice: '',
    maxPrice: '',
    rate: ''
};

export default function Shop() {

    const { t, i18n } = useTranslation();
    const [searchParams, setSearchParams] = useSearchParams();
    const categoryId = searchParams.get('categoryId') || '';
    const [page, setPage] = useState(1);
    const [search, setSearch] = useState('');
    const [sort, setSort] = useState('default');
    const [filters, setFilters] = useState({ ...initialFilters, categoryId });
    const [appliedFilters, setAppliedFilters] = useState({ ...initialFilters, categoryId });
    const productsPerPage =6;
    const debouncedMinPrice = useDebounce(filters.minPrice, 500);
    const debouncedMaxPrice = useDebounce(filters.maxPrice, 500);

    useEffect(() => {
        setFilters((prev) => ({
            ...prev,
            categoryId: categoryId
        }));

        setAppliedFilters((prev) => ({
            ...prev,
            categoryId: categoryId
        }));

        setPage(1);
    }, [categoryId]);

    useEffect(() => {
        if (debouncedMinPrice !== filters.minPrice || debouncedMaxPrice !== filters.maxPrice) {
            return;
        }
        if (isInvalidPriceRange(debouncedMinPrice, debouncedMaxPrice)) {
            return;
        }
        setAppliedFilters((prev) => ({
            ...prev,
            minPrice: debouncedMinPrice,
            maxPrice: debouncedMaxPrice
        }));

        setPage(1);
    }, [debouncedMinPrice, debouncedMaxPrice, filters.minPrice, filters.maxPrice]);

    const debouncedSearch = useDebounce(search, 500);
    const [sortBy, ascending] = sort.split('-');
    const { data, isPending, isError } = useProducts({
        page: page,
        limit: productsPerPage,
        search: debouncedSearch.trim() || undefined,
        sortBy: sort === 'default' ? undefined : sortBy,
        ascending: sort === 'default' ? undefined : ascending === 'true',
        categoryId: appliedFilters.categoryId || undefined,
        minPrice: appliedFilters.minPrice || undefined,
        maxPrice: appliedFilters.maxPrice || undefined,
        minRate: appliedFilters.rate || undefined
    });

    const products = data?.data || [];
    const totalCount = data?.totalCount || 0;
    const pageCount = Math.ceil(totalCount / productsPerPage);
    const updateCategoryParam = (value) => {
        const params = new URLSearchParams(searchParams);
        if (value) {
            params.set('categoryId', value);
        } else {
            params.delete('categoryId');
        }

        if (params.toString() !== searchParams.toString()) {
            setSearchParams(params);
        }
    }

    const handleSearchChange = (value) => {
        setSearch(value);
        setPage(1);
    }
    const handleSortChange = (value) => {
        setSort(value);
        setPage(1);
    }
    const handleFilterChange = (name, value) => {
        setFilters((prev) => ({
            ...prev,
            [name]: value
        }));

        if (name === 'minPrice' || name === 'maxPrice') {
            return;
        }

        setAppliedFilters((prev) => ({
            ...prev,
            [name]: value
        }));

        if (name === 'categoryId') {
            updateCategoryParam(value);
        }

        setPage(1);
    }

    const handleClearFilters = () => {
        setFilters(initialFilters);
        setAppliedFilters(initialFilters);
        updateCategoryParam('');
        setPage(1);
    }

    const handleRemoveFilter = (name) => {
        setFilters((prev) => ({
            ...prev,
            [name]: ''
        }));

        setAppliedFilters((prev) => ({
            ...prev,
            [name]: ''
        }));

        if (name === 'categoryId') {
            updateCategoryParam('');
        }

        setPage(1);
    }

    const renderProducts = () => {

        if (isPending) {
            return <LoadingState minHeight='auto' withContainer={false} py={8} />
        }

        if (isError) {
            return <ErrorState message={t('products.errorFetching')} withContainer={false} py={8} centered />
        }
        return (
            <>
                {products.length === 0 && (
                    <Alert severity='info'>{t('products.noResults')}</Alert>
                )}

                <Box sx={{ display: 'grid', gap: 2, gridTemplateColumns: {
                        xs: 'repeat(1, minmax(0, 1fr))',
                        sm: 'repeat(2, minmax(0, 1fr))',
                        md: 'repeat(3, minmax(0, 1fr))'
                    }
                }}>
                    {products.map((product) => (
                        <ProductCard key={product.id} product={product} />
                    ))}

                </Box>
                <ProductPagination page={page} pageCount={pageCount} onPageChange={setPage} />
            </>
        )
    }

    return (
        <PageContainer>
            <Box sx={{pt: { xs: 4, md: 5 },  pb: { xs: 5, md: 8 }, }}>
                <Breadcrumbs separator={i18n.language === 'ar' ? <NavigateBeforeIcon fontSize='small' /> : <NavigateNextIcon fontSize='small' />}
                    aria-label={t('productDetails.breadcrumbs')} sx={{ mb: 3 }}>
                    <Typography component={Link} to="/" variant='body2'
                        sx={{ color: 'text.secondary', textDecoration: 'none', '&:hover': { color: 'primary.main' } }}>
                        {t('nav.home')}
                    </Typography>
                    <Typography variant='body2' color='primary.main' aria-current='page'>
                        {t('products.title')}
                    </Typography>
                </Breadcrumbs>
                <Typography variant='overline' color='primary'>
                    {t('products.selectedWorks')}
                </Typography>
                <Typography variant='h2' sx={{ mb: 2 }}>
                    {t('products.exploreAll')}
                </Typography>
                <Typography variant='body2' color='text.secondary' sx={{ mb: 4 }}>
                    {t('products.description')}
                </Typography>
                <Box sx={{ display: 'grid', gap: { xs: 3, md: 4 }, alignItems: 'start',
                    gridTemplateColumns: {
                        xs: 'minmax(0, 1fr)',
                        md: '240px minmax(0, 1fr)'
                    }
                }}>
                    <Box sx={{ display: { xs: 'none', md: 'block' } }}>
                        <ProductFilters filters={filters}  onFilterChange={handleFilterChange} onClearFilters={handleClearFilters} />
                    </Box>

                    <Box sx={{ minWidth: 0 }}>
                        <ProductToolbar search={search} onSearchChange={handleSearchChange} sort={sort} onSortChange={handleSortChange} totalCount={totalCount} visibleCount={products.length} />
                        <MobileFiltersDrawer filters={filters}  onFilterChange={handleFilterChange} onClearFilters={handleClearFilters} />
                        <ActiveFilterChips filters={appliedFilters} onRemoveFilter={handleRemoveFilter} onClearFilters={handleClearFilters} />
                        {renderProducts()}
                    </Box>
                </Box>
            </Box>
        </PageContainer>
    )
}