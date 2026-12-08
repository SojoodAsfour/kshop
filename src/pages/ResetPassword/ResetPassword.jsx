import React from 'react';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import { Link } from 'react-router-dom';
import { Navigate } from 'react-router-dom';
import CustomButton from '../../components/ui/CustomButton';
import OTPVerification from '../OTPVerification/OTPVerification';
import { useTranslation } from 'react-i18next';
import Alert from '@mui/material/Alert';
import LockOutlinedIcon from '@mui/icons-material/LockOutlined';
import AuthLeftSide from '../../components/ui/AuthLeftSide';
import AuthHeader from '../../components/ui/AuthHeader';
import AuthTextField from '../../components/ui/AuthTextField';
import AuthPageContainer from '../../components/ui/AuthPageContainer';
import useResetPassword from '../../hooks/useResetPassword';

export default function ResetPassword() {

  const { t } = useTranslation();
  const { email, newPassword, showOTP, passwordError, register, handleSubmit, errors, onsubmit, handleBack } = useResetPassword();
  if (!email) {
    return <Navigate to="/forgot-password" replace />;
  }
  if (showOTP) {
    return (
      <OTPVerification email={email} newPassword={newPassword}
        onBack={handleBack} />
    );
  }

  return (
    <Box sx={{ display: 'flex', minHeight: '100vh', flexDirection: { xs: 'column', md: 'row' } }}>
      <AuthLeftSide />
      <AuthPageContainer>
        <AuthHeader
          icon={LockOutlinedIcon}
          title={t('resetPassword.title')}
          description={t('resetPassword.description')}
        />

        {passwordError ? <Alert severity="error" sx={{ mt: 2 }}>{passwordError}</Alert> : null}
        <Box component="form" onSubmit={handleSubmit(onsubmit)} noValidate>
          <AuthTextField
            id="reset-newPassword"
            type="password"
            label={t('resetPassword.newPassword')}
            icon={LockOutlinedIcon}
            registration={register('newPassword')}
            error={!!errors.newPassword}
            helperText={errors.newPassword?.message}
            sx={{ mt: 3 }}
          />

          <AuthTextField
            id="reset-confirmPassword"
            type="password"
            label={t('resetPassword.confirmPassword')}
            icon={LockOutlinedIcon}
            registration={register('confirmPassword')}
            error={!!errors.confirmPassword}
            helperText={errors.confirmPassword?.message}
            sx={{ mt: 2 }}
          />

          <CustomButton type="submit" fullWidth sx={{ mt: 2 }}>
            {t('resetPassword.continue')}
          </CustomButton>

        </Box>

        <Box sx={{ mt: 5, textAlign: 'center' }}>
          <Typography sx={{ fontSize: '11px', color: 'natural.main', mb: 1 }}>
            <Box component={Link} to="/forgot-password" sx={{ color: 'primary.main', fontWeight: 600, textDecoration: 'none', fontSize: '11px' }}>
              {t('resetPassword.backToForgotPassword')}
            </Box>
          </Typography>
        </Box>

      </AuthPageContainer>
    </Box>
  );
}