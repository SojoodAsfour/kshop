import * as yup from 'yup';
import i18n from '../i18n';

export const reviewSchema = yup.object({
  rating: yup.number()
    .required(() => i18n.t('validation.ratingRequired'))
    .integer(() => i18n.t('validation.invalidRating'))
    .min(1, () => i18n.t('validation.ratingRequired'))
    .max(5, () => i18n.t('validation.invalidRating')),

  comment: yup.string()
    .trim()
    .required(() => i18n.t('validation.commentRequired'))
});