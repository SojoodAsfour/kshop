import React, { useState, useRef } from 'react';
import { Navigate } from 'react-router-dom';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import TextField from '@mui/material/TextField';
import Button from '@mui/material/Button';
import CustomButton from '../../components/ui/CustomButton';
import Snackbar from '@mui/material/Snackbar';
import Alert from '@mui/material/Alert';
import useOTPVerification from '../../hooks/useOTPVerification';
import AuthLeftSide from '../../components/ui/AuthLeftSide';
import VerifiedUserOutlinedIcon from '@mui/icons-material/VerifiedUserOutlined';
import { useTranslation } from 'react-i18next';
import AuthHeader from '../../components/ui/AuthHeader';
import AuthPageContainer from '../../components/ui/AuthPageContainer';

export default function OTPVerification({ email, newPassword, onBack }) {

  const { t } = useTranslation();
  const { register, handleSubmit, errors, setValue, isSubmitting, serverError, success, onsubmit, handleClose } = useOTPVerification(email, newPassword, onBack);
  const [code, setCode] = useState(['', '', '', '']);
  const inputRefs = useRef([]);
  if (!email || !newPassword) {
    return <Navigate to="/forgot-password" />;
  }
  return (
    <Box sx={{ display: 'flex', minHeight: '100vh', flexDirection: { xs: 'column', md: 'row' } }}>
      <AuthLeftSide />
      <AuthPageContainer>
        <AuthHeader
          icon={VerifiedUserOutlinedIcon}
          title={t('otp.title')}
          description={t('otp.description')}
        />

        <Typography sx={{ fontSize: '13px', fontWeight: 600, color: 'primary.main', textAlign: 'center', mb: 3 }}>
          {email}
        </Typography>
        {serverError ? <Alert severity="error" sx={{ mt: 2 }}>{serverError}</Alert> : null}
        <Box component="form" onSubmit={handleSubmit(onsubmit)} noValidate>
          <input type="hidden" {...register('code')} />
          <Box dir="ltr" sx={{ display: 'flex', justifyContent: 'center', gap: { xs: 1, sm: 2 }, my: 3 }}>
            {code.map((digit, index) => (

              <TextField key={index} value={digit} inputRef={(element) => { inputRefs.current[index] = element; }}
                onChange={(event) => {
                  const value = event.target.value;
                  if (!/^\d?$/.test(value)) {
                    return;
                  }

                  const updatedCode = [...code];
                  updatedCode[index] = value;
                  setCode(updatedCode);
                  setValue('code', updatedCode.join(''), {
                    shouldValidate: true
                  });

                  if (value && index < 3) {
                    inputRefs.current[index + 1]?.focus();
                  }
                }}
                onKeyDown={(event) => {
                  if (event.key === 'Backspace' && !digit && index > 0) {
                    inputRefs.current[index - 1]?.focus();
                  }
                }}
                slotProps={{
                  htmlInput: {
                    maxLength: 1,
                    inputMode: 'numeric',
                    autoComplete: index === 0 ? 'one-time-code' : 'off',
                    'aria-label': `${t('otp.digit')} ${index + 1}`
                  }
                }}
                error={!!errors.code}
                sx={{
                  width: { xs: '52px', sm: '65px' },
                  '& .MuiOutlinedInput-root': {
                    borderRadius: '10px',
                    bgcolor: 'background.soft',
                    color: 'text.primary',

                    '& fieldset': {
                      borderColor: 'transparent'
                    },

                    '&.Mui-focused fieldset': {
                      borderColor: 'primary.main'
                    },

                    '&.Mui-error fieldset': {
                      borderColor: 'error.main'
                    }
                  },
                  '& input': {
                    textAlign: 'center',
                    fontSize: '24px',
                    fontWeight: 600,
                    p: { xs: 1.5, sm: 2 }
                  }
                }}
              />

            ))}
          </Box>

          <Typography color="error" textAlign="center" sx={{ fontSize: '12px' }}>
            {errors.code?.message}
          </Typography>

          <CustomButton type="submit" fullWidth sx={{ mt: 2 }} disabled={isSubmitting}>
            {isSubmitting ? t('otp.verifying') : t('otp.verify')}
          </CustomButton>

        </Box>

        <Box sx={{ mt: 5, textAlign: 'center' }}>
          <Button onClick={() => onBack("")} sx={{
            color: 'primary.main', fontWeight: 600,
            fontSize: '11px', textTransform: 'none'
          }}>
            {t('otp.backToReset')}
          </Button>
        </Box>

        <Snackbar
          open={success}
          autoHideDuration={2000}
          onClose={handleClose}
          anchorOrigin={{ vertical: "top", horizontal: "center" }}
        >
          <Alert severity="success" variant="filled">
            {t('otp.passwordChanged')}
          </Alert>
        </Snackbar>
      </AuthPageContainer>
    </Box>
  );
}