import React from 'react';
import type { Metadata } from 'next';
import ThemeRegistry from '@/components/ThemeRegistry/ThemeRegistry';
import { AuthProvider } from '@/context/AuthContext';
import { SystemProvider } from '@/context/SystemContext';
import Sidebar from '@/components/Layout/Sidebar';

export const metadata: Metadata = {
  title: 'HRIS Coffee Track',
  description: 'Time & Attendance Management System',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <ThemeRegistry>
          <AuthProvider>
            <SystemProvider>
              <Sidebar>
                {children}
              </Sidebar>
            </SystemProvider>
          </AuthProvider>
        </ThemeRegistry>
      </body>
    </html>
  );
}
