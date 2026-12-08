import React from 'react';
import { Box, Typography, Alert } from '@mui/material';
import { Link } from 'react-router-dom';
import CustomButton from '../../components/ui/CustomButton';
import useForgotPassword from '../../hooks/useForgotPassword';
import AuthLeftSide from '../../components/ui/AuthLeftSide';
import KeyOutlinedIcon from '@mui/icons-material/KeyOutlined';
import EmailOutlinedIcon from '@mui/icons-material/EmailOutlined';
import InfoOutlinedIcon from '@mui/icons-material/InfoOutlined';
import { useTranslation } from 'react-i18next';
import AuthHeader from '../../components/ui/AuthHeader';
import AuthTextField from '../../components/ui/AuthTextField';
import AuthPageContainer from '../../components/ui/AuthPageContainer';

export default function ForgotPassword() {

  const { t } = useTranslation();
  const { register, handleSubmit, errors, isSubmitting, serverError, onsubmit } = useForgotPassword();

  return (
    <Box sx={{ display: 'flex', minHeight: '100vh', flexDirection: { xs: 'column', md: 'row' } }}>
      <AuthLeftSide />
      <AuthPageContainer>
        <AuthHeader
          icon={KeyOutlinedIcon}
          title={t('forgotPassword.title')}
          description={t('forgotPassword.description')}
        />

        {serverError ? (<Alert severity="error" sx={{ mt: 2 }}>
          {serverError}
        </Alert>) : null}

        <Box component="form" onSubmit={handleSubmit(onsubmit)} noValidate>

          <AuthTextField
            id="forgot-password-email"
            type="email"
            label={t('forgotPassword.email')}
            icon={EmailOutlinedIcon}
            placeholder={t('forgotPassword.emailPlaceholder')}
            registration={register('email')}
            error={!!errors.email}
            helperText={errors.email?.message}
            sx={{ mt: 3 }}
          />

          <Box sx={{ display: 'flex', alignItems: 'flex-start', gap: 1, mt: 1, mb: 2 }}>
            <InfoOutlinedIcon sx={{ fontSize: '15px', color: 'natural.main', mt: 0.2 }} />

            <Typography sx={{ fontSize: '11px', color: 'natural.main', lineHeight: 1.5 }}>
              {t('forgotPassword.accountNote')}
            </Typography>
          </Box>

          <CustomButton type="submit" fullWidth sx={{ mt: 2 }} disabled={isSubmitting} >
            {isSubmitting ? t('forgotPassword.sending') : t('forgotPassword.sendCode')}
          </CustomButton>
        </Box>

        <Box sx={{ mt: 5, textAlign: 'center' }}>
          <Typography sx={{ fontSize: '11px', color: 'natural.main', mb: 1 }}>
            {t('forgotPassword.rememberCredentials')}{' '}
            <Box component={Link} to="/login" sx={{ color: 'primary.main', fontWeight: 600, textDecoration: 'none', fontSize: '11px' }}>
              {t('forgotPassword.backToLogin')}
            </Box>
          </Typography>
        </Box>
      </AuthPageContainer>
    </Box>
  );
}