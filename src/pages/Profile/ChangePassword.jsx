import React from 'react'
import { Box, Paper, Typography, TextField, Divider } from '@mui/material';
import { useTranslation } from 'react-i18next';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import { changePasswordSchema } from '../../validations/profileSchemas';
import useChangePassword from '../../hooks/useChangePassword';
import CustomButton from '../../components/ui/CustomButton';
import { CircularProgress } from '@mui/material';
import { toast } from 'react-toastify';


export default function ChangePassword() {

    const { t } = useTranslation();
    const { mutate: changePassword, isPending } = useChangePassword();

    const { register, handleSubmit, reset, formState: { errors } } = useForm({
        resolver: yupResolver(changePasswordSchema),
        defaultValues: {
            currentPassword: '',
            newPassword: '',
            confirmNewPassword: ''
        }
    });

    const onSubmit = (data) => {
        changePassword(data, {
            onSuccess: (response) => {
                if (response?.success === false) {
                    toast.error(response?.message || t('profile.passwordError'));
                    return;
                }
                toast.success(t('profile.passwordSuccess'));
                reset();
            },
            onError: (error) => {
                toast.error(error.response?.data?.message || t('profile.passwordError'));
            }
        });
    }

    return (
        <Paper sx={{ p: { xs: 2, sm: 3, md: 4 }, bgcolor: 'background.paper', border: 1, borderColor: 'divider', borderRadius: 2, boxShadow: 1 }}>

            <Typography variant='overline' color='primary.main' sx={{ fontWeight: 600 }}>
                {t('profile.accountSecurity')}
            </Typography>

            <Typography variant='h4' sx={{ fontSize: { xs: '1.3rem', md: '1.8rem' }, mb: 1 }}>
                {t('profile.changePassword')}
            </Typography>

            <Typography variant='body2' color='text.secondary'>
                {t('profile.changePasswordDescription')}
            </Typography>

            <Divider sx={{ my: 3 }} />

            <Box component='form' onSubmit={handleSubmit(onSubmit)} noValidate sx={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
                <TextField
                    label={t('profile.currentPassword')}
                    type='password'
                    autoComplete='current-password'
                    fullWidth
                    disabled={isPending}
                    {...register('currentPassword')}
                    error={!!errors.currentPassword}
                    helperText={errors.currentPassword?.message}
                />

                <TextField
                    label={t('profile.newPassword')}
                    type='password'
                    autoComplete='new-password'
                    fullWidth
                    disabled={isPending}
                    {...register('newPassword')}
                    error={!!errors.newPassword}
                    helperText={errors.newPassword?.message}
                />

                <TextField
                    label={t('profile.confirmNewPassword')}
                    type='password'
                    autoComplete='new-password'
                    fullWidth
                    disabled={isPending}
                    {...register('confirmNewPassword')}
                    error={!!errors.confirmNewPassword}
                    helperText={errors.confirmNewPassword?.message}
                />

                <Box sx={{ display: 'flex', justifyContent: 'flex-end' }}>
                    <CustomButton type='submit' disabled={isPending}>
                        {isPending ? <CircularProgress size={22} color='inherit' /> : t('profile.updatePassword')}
                    </CustomButton>
                </Box>

            </Box>

        </Paper>
    )
}