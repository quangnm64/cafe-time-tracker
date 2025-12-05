'use client';

import React from 'react';
import { Box, Container, Paper, Typography } from '@mui/material';

export default function AuthLayout({ children }: { children: React.ReactNode }) {
    return (
        <Box
            sx={{
                minHeight: '100vh',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                bgcolor: 'background.default',
                py: 4,
            }}
        >
            <Container maxWidth="sm">
                <Paper
                    elevation={3}
                    sx={{
                        p: 4,
                        display: 'flex',
                        flexDirection: 'column',
                        alignItems: 'center',
                        borderRadius: 3,
                    }}
                >
                    <Box sx={{ mb: 3, textAlign: 'center' }}>
                        <Typography variant="h4" component="h1" fontWeight="bold" color="primary" gutterBottom>
                            Coffee Track
                        </Typography>
                        <Typography variant="body1" color="text.secondary">
                            HRIS & Attendance System
                        </Typography>
                    </Box>
                    {children}
                </Paper>
            </Container>
        </Box>
    );
}
