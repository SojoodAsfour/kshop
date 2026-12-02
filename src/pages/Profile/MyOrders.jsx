import React from 'react'
import { Box, Paper, Typography, Divider, Chip } from '@mui/material';
import { Table, TableBody, TableCell, TableContainer, TableHead, TableRow } from '@mui/material';
import { useOutletContext } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { useState } from 'react';
import { TablePagination } from '@mui/material';

export default function MyOrders() {

    const { t, i18n } = useTranslation();
    const profile = useOutletContext();
    const orders = [...(profile?.orders || [])].sort((a, b) => new Date(b.orderDate) - new Date(a.orderDate));
    const [page, setPage] = useState(0);
    const [rowsPerPage, setRowsPerPage] = useState(5);
    const paginatedOrders = orders.slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage);

    return (
        <Paper sx={{ p: { xs: 2, sm: 3, md: 4 }, bgcolor: 'background.paper', border: 1, borderColor: 'divider', borderRadius: 2, boxShadow: 1 }}>

            <Typography variant='overline' color='primary.main' sx={{ fontWeight: 600 }}>
                {t('profile.orderHistory')}
            </Typography>
            <Typography variant='h4' sx={{ fontSize: { xs: '1.3rem', md: '1.8rem' }, mb: 1 }}>
                {t('profile.myOrders')}
            </Typography>
            <Typography variant='body2' color='text.secondary'>
                {t('profile.ordersDescription')}
            </Typography>

            <Divider sx={{ my: 3 }} />
            {orders.length === 0 ? (
                <Box sx={{ py: 5, textAlign: 'center' }}>
                    <Typography color='text.secondary'>
                        {t('profile.noOrders')}
                    </Typography>
                </Box>
            ) : (
                <>
                    <TableContainer sx={{ overflowX: 'auto' }}>
                        <Table sx={{ minWidth: 450 }}>
                            <TableHead>
                                <TableRow sx={{ bgcolor: 'background.soft' }}>
                                    <TableCell>{t('profile.orderId')}</TableCell>
                                    <TableCell>{t('profile.orderDate')}</TableCell>
                                    <TableCell>{t('profile.amount')}</TableCell>
                                    <TableCell>{t('profile.paymentStatus')}</TableCell>
                                </TableRow>
                            </TableHead>
                            <TableBody>
                                {paginatedOrders.map((order) => (
                                    <TableRow key={order.id} hover>

                                        <TableCell sx={{ color: 'primary.main', fontWeight: 600 }}>
                                            #{order.id}
                                        </TableCell>

                                        <TableCell>
                                            {new Date(order.orderDate).toLocaleDateString(i18n.language)}
                                        </TableCell>

                                        <TableCell sx={{ fontWeight: 600, whiteSpace: 'nowrap' }}>
                                            ${order.amountPaid.toFixed(2)}
                                        </TableCell>

                                        <TableCell>
                                            <Chip size='small' variant='outlined'
                                                label={order.paymentStatus === 'paid' ? t('profile.paid') : order.paymentStatus === 'unpaid' ? t('profile.unpaid') : t('profile.notSpecified')}
                                                color={order.paymentStatus === 'paid' ? 'success' : order.paymentStatus === 'unpaid' ? 'warning' : 'default'}
                                            />
                                        </TableCell>

                                    </TableRow>
                                ))}

                            </TableBody>
                        </Table>
                    </TableContainer>

                    <TablePagination component='div' count={orders.length}
                        page={page} rowsPerPage={rowsPerPage}
                        rowsPerPageOptions={[5, 10, 25]}
                        onPageChange={(event, newPage) => setPage(newPage)}
                        onRowsPerPageChange={(event) => {
                            setRowsPerPage(Number(event.target.value));
                            setPage(0);
                        }}
                        getItemAriaLabel={(type) => t(`profile.pagination.${type}`)}
                        labelRowsPerPage={t('profile.rowsPerPage')}
                        labelDisplayedRows={({ from, to, count }) => t('profile.displayedRows', { from, to, count })}
                        sx={{
                            '& .MuiTablePagination-toolbar': {
                                flexWrap: { xs: 'wrap', sm: 'nowrap' },
                                justifyContent: 'flex-end',
                                px: 0,
                                gap: { xs: 1, sm: 0 }
                            },
                            '& .MuiTablePagination-spacer': {
                                display: { xs: 'none', sm: 'block' }
                            },
                            '& .MuiTablePagination-actions': {
                                ml: { xs: 0, sm: 2 }
                            }
                        }}
                    />
                </>
            )}

        </Paper>
    )
}