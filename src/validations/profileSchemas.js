import * as yup from 'yup';
import i18n from '../i18n';

export const changeEmailSchema = yup.object({
  newEmail: yup.string()
    .trim()
    .required(() => i18n.t('validation.emailRequired'))
    .email(() => i18n.t('validation.invalidEmail'))
});

export const changePasswordSchema = yup.object({
  currentPassword: yup.string()
    .required(() => i18n.t('validation.passwordRequired')),

  newPassword: yup.string()
    .required(() => i18n.t('validation.newPasswordRequired'))
    .min(8, () => i18n.t('validation.resetPasswordMin'))
    .matches(/[A-Z]/, () => i18n.t('validation.resetPasswordUppercase'))
    .matches(/[0-9]/, () => i18n.t('validation.resetPasswordNumber'))
    .matches(/[^a-zA-Z0-9]/, () => i18n.t('validation.resetPasswordSymbol')),

  confirmNewPassword: yup.string()
    .required(() => i18n.t('validation.confirmPasswordRequired'))
    .oneOf([yup.ref('newPassword')], () => i18n.t('validation.passwordMismatch'))
});