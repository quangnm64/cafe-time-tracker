'use client';

import React from 'react';
import PageContainer from '@/components/Layout/PageContainer';

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
    return (
        <PageContainer title="Dashboard">
            {children}
        </PageContainer>
    );
}
