import React from 'react'
import Typography from '@mui/material/Typography';
import Box from '@mui/material/Box';
import { Link } from 'react-router-dom';
import Alert from '@mui/material/Alert';
import CustomButton from '../../components/ui/CustomButton';
import PersonOutlinedIcon from '@mui/icons-material/PersonOutlined';
import AccountCircleOutlinedIcon from '@mui/icons-material/AccountCircleOutlined';
import EmailOutlinedIcon from '@mui/icons-material/EmailOutlined';
import PhoneOutlinedIcon from '@mui/icons-material/PhoneOutlined';
import LockOutlinedIcon from '@mui/icons-material/LockOutlined';
import useRegister from '../../hooks/useRegister';
import { useTranslation } from 'react-i18next';
import AuthLeftSide from '../../components/ui/AuthLeftSide';
import AuthHeader from '../../components/ui/AuthHeader';
import AuthTextField from '../../components/ui/AuthTextField';
import AuthPageContainer from '../../components/ui/AuthPageContainer';

export default function Register() {
  const { t } = useTranslation();
  const { register,handleSubmit,errors,isSubmitting,serverError,onsubmit} = useRegister();

  return (
    <Box sx={{ display: 'flex', minHeight: '100vh', flexDirection: { xs: 'column', md: 'row' } }}>
      <AuthLeftSide />
      <AuthPageContainer>
        <AuthHeader
          icon={PersonOutlinedIcon}
          title={t('register.title')}
          description={t('register.introDescription')}
        />

        {serverError ? <Alert severity="error" sx={{ mt: 2 }}>{serverError}</Alert> : null}
        <Box component="form" onSubmit={handleSubmit(onsubmit)} noValidate>
          <AuthTextField
            id="register-fullName"
            label={`${t('register.fullName')} *`}
            icon={PersonOutlinedIcon}
            placeholder={t('register.fullNamePlaceholder')}
            registration={register('fullName')}
            error={!!errors.fullName}
            helperText={errors.fullName?.message}
            sx={{ mt: 2 }}
          />

          <AuthTextField
            id="register-userName"
            label={`${t('register.username')} *`}
            icon={AccountCircleOutlinedIcon}
            placeholder={t('register.usernamePlaceholder')}
            registration={register('userName')}
            error={!!errors.userName}
            helperText={errors.userName?.message}
            sx={{ mt: 2 }}
          />

          <AuthTextField
            id="register-email"
            type="email"
            label={`${t('register.email')} *`}
            icon={EmailOutlinedIcon}
            placeholder={t('register.emailPlaceholder')}
            registration={register('email')}
            error={!!errors.email}
            helperText={errors.email?.message}
            sx={{ mt: 2 }}
          />

          <AuthTextField
            id="register-phoneNumber"
            type="tel"
            label={`${t('register.phone')} *`}
            icon={PhoneOutlinedIcon}
            placeholder={t('register.phonePlaceholder')}
            registration={register('phoneNumber')}
            error={!!errors.phoneNumber}
            helperText={errors.phoneNumber?.message}
            sx={{ mt: 2 }}
          />

          <AuthTextField
            id="register-password"
            type="password"
            label={`${t('register.password')} *`}
            icon={LockOutlinedIcon}
            placeholder={t('register.passwordPlaceholder')}
            registration={register('password')}
            error={!!errors.password}
            helperText={errors.password?.message}
            sx={{ mt: 2 }}
          />

          <CustomButton type="submit" fullWidth sx={{ mt: 2 }} disabled={isSubmitting}>
            {isSubmitting ? t('register.submitting') : t('register.submit')}
          </CustomButton>

        </Box>
        <Box sx={{ mt: 5, textAlign: 'center' }}>
          <Typography sx={{ fontSize: '11px', color: 'natural.main', mb: 1 }}>
            {t('register.alreadyHaveAccount')}{' '}
            <Box component={Link} to="/login" sx={{ color: 'primary.main', fontWeight: 600, textDecoration: 'none', fontSize: '11px' }}>
              {t('register.signIn')}
            </Box>
          </Typography>
        </Box>
      </AuthPageContainer>
    </Box>
  );
}