import React from 'react'
import { Card, CardActionArea, CardContent, CardMedia, Rating } from '@mui/material';
import { Typography } from '@mui/material';
import { Link } from 'react-router-dom';
import useAddToCard from '../../hooks/useAddToCard';
import CustomButton from './CustomButton';
import { Box } from '@mui/material';
import ShoppingCartOutlinedIcon from '@mui/icons-material/ShoppingCartOutlined';
import { useTranslation } from 'react-i18next';


export default function ProductCard({ product }) {
    const { mutate: addToCart, isPending } = useAddToCard();
    const { t } = useTranslation();
    const hasDiscount = product.discount > 0 && product.finalPrice != null;

    return (
        <>
            <Card sx={{
                height: '100%', border: 1, borderColor: 'divider', boxShadow: 'none',
                borderRadius: 2, display: 'flex', flexDirection: 'column'
            }}>
                <CardActionArea component={Link} to={`/products/${product.id}`} sx={{
                    flexGrow: 1, display: 'flex', flexDirection: 'column',
                    alignItems: 'stretch', justifyContent: 'flex-start'
                }}>
                    <Box sx={{ position: 'relative' }}>
                        <CardMedia component="img" image={product.image} alt={product.name}
                            sx={{ width: '100%', aspectRatio: '1 / 1', objectFit: 'contain', bgcolor: 'background.soft' }} />

                        {hasDiscount && (
                            <Box sx={{ position: 'absolute', top: 10, insetInlineStart: 10, bgcolor: 'primary.main', color: 'primary.contrastText', px: 1.5, py: 0.5, borderRadius: 1 }}>
                                <Typography variant='caption' sx={{ fontWeight: 600 }}>
                                    -{product.discount}%
                                </Typography>
                            </Box>
                        )}
                    </Box>

                    <CardContent sx={{ p: 2, flexGrow: 1 }}>
                        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 0.5 }}>
                            <Typography variant='caption' color='text.secondary' sx={{ fontSize: '0.65rem' }}>
                                {t('products.productNumber')} #{product.id}
                            </Typography>
                            <Rating value={product.rate} readOnly size='small' />
                        </Box>

                        <Typography variant='h6' component='h3' sx={{
                            fontSize: '0.95rem', fontWeight: 500, lineHeight: 1.5, minHeight: '2.85rem',
                            display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden'
                        }}>
                            {product.name}
                        </Typography>

                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mt: 0.5 }}>
                            <Typography color='primary' sx={{ fontSize: '0.9rem', fontWeight: 600 }}>
                                {hasDiscount ? product.finalPrice : product.price}
                            </Typography>

                            {hasDiscount && (
                                <Typography color='text.secondary' sx={{ fontSize: '0.8rem', textDecoration: 'line-through' }}>
                                    {product.price}
                                </Typography>
                            )}
                        </Box>
                    </CardContent>

                </CardActionArea>
                <Box sx={{ px: 2, pb: 2, mt: 'auto' }}>
                    <CustomButton onClick={() => addToCart(product.id)} disabled={isPending} sx={{
                        py: 1, fontSize: '0.75rem', boxShadow: 'none',
                        '&:hover': {
                            boxShadow: 'none'
                        }
                    }}>
                        <ShoppingCartOutlinedIcon sx={{ fontSize: 16, mr: 1 }} />
                        {t('products.addToCart')}
                    </CustomButton>
                </Box>
            </Card>
        </>
    )
}