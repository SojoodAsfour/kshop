import React from 'react'
import { Box, Paper, Typography, TextField, Divider } from '@mui/material';
import { useOutletContext } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import { changeEmailSchema } from '../../validations/profileSchemas';
import useChangeEmail from '../../hooks/useChangeEmail';
import CustomButton from '../../components/ui/CustomButton';
import { CircularProgress } from '@mui/material';
import { toast } from 'react-toastify';

export default function ChangeEmail() {

    const { t } = useTranslation();
    const profile = useOutletContext();
    const { mutate: changeEmail, isPending } = useChangeEmail();

    const { register, handleSubmit, reset, formState: { errors } } = useForm({
        resolver: yupResolver(changeEmailSchema),
        defaultValues: {
            newEmail: ''
        }
    });

    const onSubmit = (data) => {
        changeEmail(data.newEmail, {
            onSuccess: () => {
                toast.success(t('profile.emailSuccess'));
                reset();
            },
            onError: (error) => {
                toast.error(t('profile.emailError'));
                console.log("Error", error);
            }
        });
    }

    return (
        <Paper sx={{ p: { xs: 2, sm: 3, md: 4 }, bgcolor: 'background.paper', border: 1, borderColor: 'divider', borderRadius: 2, boxShadow: 1 }}>

            <Typography variant='overline' color='primary.main' sx={{ fontWeight: 600 }}>
                {t('profile.accountSecurity')}
            </Typography>

            <Typography variant='h4' sx={{ fontSize: { xs: '1.3rem', md: '1.8rem' }, mb: 1 }}>
                {t('profile.changeEmail')}
            </Typography>

            <Typography variant='body2' color='text.secondary'>
                {t('profile.changeEmailDescription')}
            </Typography>

            <Divider sx={{ my: 3 }} />

            <Box component='form' onSubmit={handleSubmit(onSubmit)} noValidate sx={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
                <TextField label={t('profile.currentEmail')}value={profile?.email || ''} fullWidth slotProps={{ input: { readOnly: true } }} />

                <TextField label={t('profile.newEmail')} type='email'
                    fullWidth
                    disabled={isPending}
                    {...register('newEmail')} error={!!errors.newEmail}
                    helperText={errors.newEmail?.message} />

                <Box sx={{ display: 'flex', justifyContent: 'flex-end' }}>
                    <CustomButton type='submit' disabled={isPending}>
                        {isPending ? <CircularProgress size={22} color='inherit' /> : t('profile.updateEmail')}
                    </CustomButton>
                </Box>

            </Box>

        </Paper>
    )
}