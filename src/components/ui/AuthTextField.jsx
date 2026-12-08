import React from 'react';
import { Box, TextField, Typography } from '@mui/material';

export default function AuthTextField({ label, icon: Icon, registration, sx, ...props }) {

    const { ref, ...fieldRegistration } = registration || {};

    return (
        <Box sx={sx}>
            <Typography component="label" htmlFor={props.id} sx={{fontSize: '11px', fontWeight: 'bold', color: 'natural.main', mb: 1, display: 'block' }}>
                {label}
            </Typography>
            <Box sx={{ position: 'relative' }}>
                {Icon && (
                    <Icon sx={{
                        position: 'absolute',
                        insetInlineStart: 14,
                        top: 12,
                        fontSize: '20px',
                        color: 'text.secondary',
                        zIndex: 2,
                        pointerEvents: 'none'
                    }} />
                )}

                <TextField
                    fullWidth size="small"
                    {...fieldRegistration}
                    {...props}
                    inputRef={ref}
                    sx={{
                        '& .MuiOutlinedInput-root': {
                            bgcolor: 'background.soft',
                            color: 'text.primary',
                            borderRadius: '10px',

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

                        '& .MuiOutlinedInput-input': {
                            paddingInlineStart: Icon ? '42px' : '14px',
                            fontSize: '13px',
                            py: 1.5
                        },

                        '& .MuiFormHelperText-root': {
                            marginInlineStart: 0,
                            marginInlineEnd: 0
                        }
                    }}
                />
            </Box>
        </Box>
    )
}