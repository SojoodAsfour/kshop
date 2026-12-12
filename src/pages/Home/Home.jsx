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
import CategorySections from '../../components/Home/CategorySections';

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
      <Products title={t('home.curatedEssentials')} limit={4} products={data.newArrivals} subtitle={t('products.selectedWorks')} description={t('products.description')} />
      <Products title={t('home.deals.title')} limit={4} products={data.deals} subtitle={t('home.deals.subtitle')} description={t('home.deals.description')} />
      <FormTactileSection products={data.bestSellers} />
      <CategorySections categories={data.categorySections} />
      <ManifestoSection />
      <TopRatedSection products={data.topRated} />
    </>
  )
}