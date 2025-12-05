'use client';

import React, { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/context/AuthContext';
import { CircularProgress, Box } from '@mui/material';
import PageContainer from '@/components/Layout/PageContainer';

export default function AdminLayout({ children }: { children: React.ReactNode }) {
    const { user, isLoading } = useAuth();
    const router = useRouter();

    useEffect(() => {
        if (!isLoading) {
            if (!user) {
                router.push('/login');
            } else if (user.role === 'Staff') {
                router.push('/'); // Redirect staff to dashboard
            }
        }
    }, [user, isLoading, router]);

    if (isLoading) {
        return (
            <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '100vh' }}>
                <CircularProgress />
            </Box>
        );
    }

    if (!user || user.role === 'Staff') {
        return null; // Don't render content while redirecting
    }

    return (
        <PageContainer title="Admin Portal" maxWidth="xl">
            {children}
        </PageContainer>
    );
}
