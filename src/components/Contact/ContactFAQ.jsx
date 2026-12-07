import React from 'react'
import Box from '@mui/material/Box';
import { Accordion, AccordionSummary, AccordionDetails, Typography } from '@mui/material';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import { useTranslation } from 'react-i18next';

export default function ContactFAQ() {

    const { t } = useTranslation();

    const faqs = [
        {
            question: t('contact.faq.orderQuestion'),
            answer: t('contact.faq.orderAnswer')
        },
        {
            question: t('contact.faq.paymentQuestion'),
            answer: t('contact.faq.paymentAnswer')
        },
        {
            question: t('contact.faq.cartQuestion'),
            answer: t('contact.faq.cartAnswer')
        },
        {
            question: t('contact.faq.trackingQuestion'),
            answer: t('contact.faq.trackingAnswer')
        },
        {
            question: t('contact.faq.passwordQuestion'),
            answer: t('contact.faq.passwordAnswer')
        }
    ];

    return (
        <Box sx={{ py: { xs: 5, md: 8 }, maxWidth: 850, mx: 'auto' }}>
            <Box sx={{ textAlign: 'center', mb: 4 }}>
                <Typography variant='overline' color='primary'>
                    {t('contact.faq.subtitle')}
                </Typography>

                <Typography variant='h3' sx={{ mb: 2 }}>
                    {t('contact.faq.title')}
                </Typography>

                <Typography variant='body2' color='text.secondary'>
                    {t('contact.faq.description')}
                </Typography>

            </Box>
            {faqs.map((faq, index) => (
                <Accordion key={index} disableGutters elevation={0}
                    sx={{
                        bgcolor: 'background.paper', border: 1,
                        borderColor: 'divider', borderRadius: '8px !important',
                        mb: 1.5, overflow: 'hidden',
                        '&::before': { display: 'none' }
                    }}>

                    <AccordionSummary expandIcon={<ExpandMoreIcon sx={{ color: 'primary.main' }} />}
                        id={`faq-header-${index}`}
                        aria-controls={`faq-content-${index}`}
                        sx={{ px: 3, py: 1 }}>

                        <Typography variant='subtitle2' sx={{ fontWeight: 600 }}>
                            {faq.question}
                        </Typography>

                    </AccordionSummary>
                    <AccordionDetails sx={{ px: 3, pb: 3 }}>

                        <Typography variant='body2' color='text.secondary'>
                            {faq.answer}
                        </Typography>

                    </AccordionDetails>
                </Accordion>
            ))}
        </Box>
    )
}