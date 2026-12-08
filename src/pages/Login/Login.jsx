import React from 'react'
import Typography from '@mui/material/Typography';
import Box from '@mui/material/Box';
import { Link } from 'react-router-dom';
import Alert from '@mui/material/Alert';
import CustomButton from '../../components/ui/CustomButton';
import EmailOutlinedIcon from '@mui/icons-material/EmailOutlined';
import LockOutlinedIcon from '@mui/icons-material/LockOutlined';
import useLogin from '../../hooks/useLogin';
import { useTranslation } from 'react-i18next';
import AuthLeftSide from '../../components/ui/AuthLeftSide';
import AuthHeader from '../../components/ui/AuthHeader';
import AuthTextField from '../../components/ui/AuthTextField';
import AuthPageContainer from '../../components/ui/AuthPageContainer';

export default function Login() {

  const { t } = useTranslation();
  const { register, handleSubmit, errors, isSubmitting, serverError, onsubmit } = useLogin();

  return (
    <Box sx={{ display: 'flex', minHeight: '100vh', flexDirection: { xs: 'column', md: 'row' } }}>
      <AuthLeftSide />
      <AuthPageContainer>
        <AuthHeader
          icon={LockOutlinedIcon}
          title={t('login.title')}
          description={t('login.subtitle')}
        />
        {serverError ? <Alert severity="error" sx={{ mt: 2 }}>{serverError}</Alert> : null}
        <Box component="form" onSubmit={handleSubmit(onsubmit)} noValidate>

          <AuthTextField
            id="login-email"
            type="email"
            label={`${t('login.email')} *`}
            icon={EmailOutlinedIcon}
            placeholder={t('login.emailPlaceholder')}
            registration={register('email')}
            error={!!errors.email}
            helperText={errors.email?.message}
            sx={{ mt: 3 }}
          />

          <AuthTextField
            id="login-password"
            type="password"
            label={`${t('login.password')} *`}
            icon={LockOutlinedIcon}
            placeholder={t('login.passwordPlaceholder')}
            registration={register('password')}
            error={!!errors.password}
            helperText={errors.password?.message}
            sx={{ mt: 2 }}
          />

          <Box sx={{ display: 'flex', justifyContent: 'flex-end', mt: 2 }}>

            <Box component={Link} to="/forgot-password" sx={{
              fontSize: '11px', fontWeight: 600,
              color: 'primary.main', textDecoration: 'none'
            }}>
              {t('login.forgotPassword')}
            </Box>
          </Box>
          <CustomButton type="submit" fullWidth sx={{ mt: 2 }} disabled={isSubmitting}>
            {isSubmitting ? t('login.submitting') : t('login.submit')}
          </CustomButton>
        </Box>
        <Box sx={{ mt: 5, textAlign: 'center' }}>
          <Typography sx={{ fontSize: '11px', color: 'natural.main', mb: 1 }}>
            {t('login.newUser')}{' '}
            <Box component={Link} to="/register" sx={{ color: 'primary.main', fontWeight: 600, textDecoration: 'none', fontSize: '11px' }}>
              {t('login.createAccount')}
            </Box>
          </Typography>
        </Box>
      </AuthPageContainer>
    </Box>
  );
}