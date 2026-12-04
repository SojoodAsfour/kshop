import React from 'react'
import { Box, Paper, Typography, Rating, TextField, Divider, CircularProgress } from '@mui/material';
import CustomButton from '../ui/CustomButton';
import { useTranslation } from 'react-i18next';
import { useForm, Controller } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import { reviewSchema } from '../../validations/reviewSchema';
import useAddReview from '../../hooks/useAddReview';
import { useAuthStore } from '../../store/useAuthStore';
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';

export default function ReviewForm({ productId, onReviewAdded }) {

    const { t, i18n } = useTranslation();
    const token = useAuthStore((state) => state.token);
    const navigate = useNavigate();
    const { mutate: addReview, isPending } = useAddReview();
    const isArabic = i18n.language === 'ar';

    const { register, handleSubmit, control, reset, formState: { errors } } = useForm({
        resolver: yupResolver(reviewSchema),
        defaultValues: {
            rating: 0,
            comment: ''
        }
    });

    const getErrorMessage = (message) => {
        if (message === 'You can only review products you have received.') {
            return t('productDetails.reviewNotReceived');
        }
        return message || t('productDetails.reviewError');
    }

    const onSubmit = (data) => {
        addReview({ productId, rating: data.rating, comment: data.comment }, {
            onSuccess: (response) => {
                if (response?.success === false) {
                    toast.error(getErrorMessage(response?.message));
                    return;
                }
                toast.success(t('productDetails.reviewSuccess'));
                reset();
                onReviewAdded?.();
            },
            onError: (error) => {
                toast.error(getErrorMessage(error.response?.data?.message));
            }
        });
    }

    return (
        <Paper sx={{
            p: { xs: 2, sm: 3 }, bgcolor: 'background.paper',
            border: 1, borderColor: 'divider', borderRadius: 2,
            boxShadow: 1, minWidth: 0
        }}>

            <Typography variant='h5' sx={{ fontWeight: 600, mb: 1 }}>
                {t('productDetails.writeReview')}
            </Typography>

            <Typography variant='body2' color='text.secondary'>
                {t('productDetails.reviewDescription')}
            </Typography>

            <Divider sx={{ my: 2 }} />

            {!token ? (
                <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
                    <Typography variant='body2' color='text.secondary'>
                        {t('productDetails.loginToReview')}
                    </Typography>

                    <CustomButton onClick={() => navigate('/login')}>
                        {t('nav.login')}
                    </CustomButton>
                </Box>
            ) : (
                <Box component='form' onSubmit={handleSubmit(onSubmit)}
                    sx={{ display: 'flex', flexDirection: 'column', gap: 3 }}>

                    <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1 }}>

                        <Typography variant='body2' sx={{ fontWeight: 600 }}>
                            {t('productDetails.yourRating')}
                        </Typography>

                        <Controller name='rating' control={control}
                            render={({ field }) => (
                                <Rating name={field.name} value={field.value}
                                    onChange={(event, value) => field.onChange(value || 0)}
                                    onBlur={field.onBlur} disabled={isPending}
                                    size='large' sx={{ color: 'primary.main' }}
                                />
                            )}
                        />

                        {errors.rating && (
                            <Typography variant='caption' sx={{ color: 'error.main' }}>
                                {errors.rating.message}
                            </Typography>
                        )}

                    </Box>

                    <TextField label={t('productDetails.yourComment')}
                        placeholder={t('productDetails.commentPlaceholder')}
                        multiline rows={4} fullWidth disabled={isPending}
                        {...register('comment')}
                        error={!!errors.comment}
                        helperText={errors.comment?.message}
                        sx={{
                            '& .MuiInputLabel-root': {
                                ...(isArabic && {
                                    left: 'auto', right: 0,
                                    transformOrigin: 'top right',
                                    transform: 'translate(-14px, 16px) scale(1)'
                                })
                            },
                            '& .MuiInputLabel-shrink': {
                                ...(isArabic && {
                                    transform: 'translate(-14px, -9px) scale(0.75)'
                                })
                            },
                            '& .MuiOutlinedInput-notchedOutline': {
                                textAlign: isArabic ? 'right' : 'left'
                            },
                            '& .MuiFormHelperText-root': {
                                textAlign: isArabic ? 'right' : 'left'
                            },
                            '& textarea': {
                                textAlign: isArabic ? 'right' : 'left'
                            }
                        }}
                    />

                    <CustomButton type='submit' disabled={isPending}>
                        {isPending ? <CircularProgress size={20} color='inherit' /> : t('productDetails.submitReview')}
                    </CustomButton>

                    <Typography variant='caption' color='text.secondary' sx={{ textAlign: 'center' }}>
                        {t('productDetails.reviewNotice')}
                    </Typography>

                </Box>
            )}

        </Paper>
    )
}