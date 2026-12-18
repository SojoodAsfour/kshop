import React from 'react'
import { Box, Typography, Rating, Chip, Divider, CircularProgress } from '@mui/material';
import CustomButton from '../ui/CustomButton';
import ShoppingBagOutlinedIcon from '@mui/icons-material/ShoppingBagOutlined';
import { useTranslation } from 'react-i18next';
import { useState } from 'react';
import { Button } from '@mui/material';
import KeyboardArrowDownIcon from '@mui/icons-material/KeyboardArrowDown';
import KeyboardArrowUpIcon from '@mui/icons-material/KeyboardArrowUp';

export default function ProductInfo({ product, onAddToCart, isPending }) {

    const { t } = useTranslation();
    const inStock = product.quantity > 0;
    const [expanded, setExpanded] = useState(false);
    const description = product.description || '';
    const isLongDescription = description.length > 250;
    const hasDiscount = product.discount > 0 && product.finalPrice != null;

    return (
        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2, minWidth: 0 }}>

            <Box>
                <Chip label={inStock ? t('products.inStock') : t('products.outOfStock')}
                    color={inStock ? 'success' : 'error'} size='small' variant='outlined'
                />
            </Box>

            <Typography variant='h4' component='h1' sx={{ fontWeight: 600 }}>
                {product.name}
            </Typography>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, flexWrap: 'wrap' }}>
                <Rating value={product.rate || 0} precision={0.5} readOnly
                    sx={{ color: 'primary.main' }}
                />
                <Typography variant='body2' sx={{ fontWeight: 600 }}>
                    {(product.rate || 0).toFixed(1)}
                </Typography>
                <Typography variant='body2' color='text.secondary'>
                    ({product.reviews?.length || 0} {t('products.reviews')})
                </Typography>
            </Box>
            <Box sx={{ bgcolor: 'background.soft', p: 2, borderRadius: 2, display: 'flex', alignItems: 'center', gap: 2, flexWrap: 'wrap' }}>
                <Typography variant='h4' color='primary.main' sx={{ fontWeight: 600 }}>
                    ${(hasDiscount ? product.finalPrice : product.price).toFixed(2)}
                </Typography>
                {hasDiscount && (
                    <>
                        <Typography variant='body1' color='text.secondary' sx={{ textDecoration: 'line-through' }}>
                            ${product.price.toFixed(2)}
                        </Typography>
                        <Chip label={`-${product.discount}%`} color='primary' size='small' />
                    </>
                )}
            </Box>
            <Divider />
            <Box>
                <Typography variant='body2' color='text.secondary' sx={{ lineHeight: 1.8, overflowWrap: 'anywhere' }}>
                    {expanded || !isLongDescription ? description : `${description.slice(0, 250)}...`}
                </Typography>

                {isLongDescription && (
                    <Button onClick={() => setExpanded(!expanded)}
                        endIcon={expanded ? <KeyboardArrowUpIcon /> : <KeyboardArrowDownIcon />}
                        aria-expanded={expanded}
                        sx={{color: 'primary.main', textTransform: 'none', fontSize: '0.8rem',
                            fontWeight: 600, px: 0, mt: 1,
                            '&:hover': { bgcolor: 'transparent' }
                        }}>
                        {expanded ? t('productDetails.readLess') : t('productDetails.readMore')}
                    </Button>
                )}
            </Box>

            <CustomButton variant='contained' color='primary' disabled={!inStock || isPending}
                onClick={onAddToCart} sx={{ mt: 1, gap: 1, width: { xs: '100%', md: 'fit-content' }, px: 5 }}>
                {isPending ? <CircularProgress size={20} color='inherit' /> : <ShoppingBagOutlinedIcon fontSize='small' />}
                {t('products.addToCart')}
            </CustomButton>

        </Box>
    )
}