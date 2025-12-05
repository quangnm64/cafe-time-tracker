'use client';

import React, { useState } from 'react';
import { TextField, Button, Typography, Box, Alert, Link as MuiLink } from '@mui/material';
import Link from 'next/link';

export default function ForgotPasswordPage() {
    const [email, setEmail] = useState('');
    const [submitted, setSubmitted] = useState(false);
    const [error, setError] = useState('');

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setError('');

        try {
            // Mock API call
            await new Promise((resolve) => setTimeout(resolve, 1000));
            setSubmitted(true);
        } catch (err) {
            setError('Failed to send reset email. Please try again.');
        }
    };

    if (submitted) {
        return (
            <Box sx={{ width: '100%', textAlign: 'center' }}>
                <Typography variant="h5" component="h2" gutterBottom fontWeight="600">
                    Check Your Email
                </Typography>
                <Typography variant="body1" color="text.secondary" paragraph>
                    We have sent a password reset link to <strong>{email}</strong>.
                    Please check your inbox and follow the instructions.
                </Typography>
                <Button
                    component={Link}
                    href="/login"
                    variant="contained"
                    fullWidth
                    sx={{ mt: 2 }}
                >
                    Back to Login
                </Button>
            </Box>
        );
    }

    return (
        <Box component="form" onSubmit={handleSubmit} sx={{ width: '100%' }}>
            <Typography variant="h5" component="h2" gutterBottom align="center" fontWeight="600">
                Reset Password
            </Typography>
            <Typography variant="body2" color="text.secondary" align="center" sx={{ mb: 3 }}>
                Enter your email address and we'll send you a link to reset your password.
            </Typography>

            {error && (
                <Alert severity="error" sx={{ mb: 2 }}>
                    {error}
                </Alert>
            )}

            <TextField
                margin="normal"
                required
                fullWidth
                id="email"
                label="Email Address"
                name="email"
                autoComplete="email"
                autoFocus
                value={email}
                onChange={(e) => setEmail(e.target.value)}
            />

            <Button
                type="submit"
                fullWidth
                variant="contained"
                sx={{ mt: 3, mb: 2, py: 1.5, fontSize: '1rem' }}
            >
                Send Reset Link
            </Button>

            <Box sx={{ display: 'flex', justifyContent: 'center', mt: 2 }}>
                <MuiLink component={Link} href="/login" variant="body2">
                    Back to Login
                </MuiLink>
            </Box>
        </Box>
    );
}
