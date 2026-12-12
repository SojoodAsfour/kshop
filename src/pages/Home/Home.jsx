import React from 'react'
import Categories from '../../components/Categories/Categories'
import Products from '../../components/Products/Products'
import Alert from '@mui/material/Alert';
import { useAuthStore } from '../../store/useAuthStore';
import HeroSection from '../../components/Home/HeroSection';
import FormTactileSection from '../../components/Home/FormTactileSection';
import ManifestoSection from '../../components/Home/ManifestoSection';
import TopRatedSection from '../../components/Home/TopRatedSection';
import { useTranslation } from 'react-i18next';
import { useHome } from '../../hooks/useHome';
import { Box, CircularProgress } from '@mui/material';

export default function Home() {
  const token = useAuthStore((state) => state.token);
  const { t } = useTranslation();
  const { data, isPending, isError } = useHome();

  if (isPending) {
    return (
      <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
        <CircularProgress />
      </Box>
    )
  }

  if (isError) {
    return (
      <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
        <Alert severity="error">{t('home.errorLoadingProducts')}</Alert>
      </Box>
    )
  }

  return (
    <>
      {
        token ? <Alert severity="success">{t('home.welcomeBack')}</Alert> : <Alert severity="info">{t('home.loginNotice')}</Alert>
      }
      <HeroSection banners={data.banners} />
      <Categories title={t('home.shopByCategory')} showViewAll limit={4} categories={data.categories} />
      <Products title={t('home.curatedEssentials')} limit={4} products={data.newArrivals} />
      <FormTactileSection products={data.bestSellers} />
      <ManifestoSection />
      <TopRatedSection products={data.topRated}/>
    </>
  )
}