'use client';

import React from 'react';
import { Container, Box, Typography, Breadcrumbs, Link as MuiLink } from '@mui/material';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

interface PageContainerProps {
    children: React.ReactNode;
    title?: string;
    maxWidth?: 'xs' | 'sm' | 'md' | 'lg' | 'xl' | false;
}

export default function PageContainer({ children, title, maxWidth = 'lg' }: PageContainerProps) {
    const pathname = usePathname();
    const paths = pathname.split('/').filter((x) => x);

    return (
        <Box
            component="main"
            sx={{
                flexGrow: 1,
                py: 3,
                px: { xs: 2, sm: 3 },
                minHeight: '100vh',
                bgcolor: 'background.default',
            }}
        >
            <Container maxWidth={maxWidth}>
                {title && (
                    <Box mb={4}>
                        <Breadcrumbs aria-label="breadcrumb" sx={{ mb: 1 }}>
                            <MuiLink component={Link} href="/" color="inherit" underline="hover">
                                Home
                            </MuiLink>
                            {paths.map((path, index) => {
                                const href = `/${paths.slice(0, index + 1).join('/')}`;
                                const isLast = index === paths.length - 1;
                                const name = path.charAt(0).toUpperCase() + path.slice(1).replace(/-/g, ' ');

                                return isLast ? (
                                    <Typography key={path} color="text.primary">
                                        {name}
                                    </Typography>
                                ) : (
                                    <MuiLink key={path} component={Link} href={href} color="inherit" underline="hover">
                                        {name}
                                    </MuiLink>
                                );
                            })}
                        </Breadcrumbs>
                        <Typography variant="h4" component="h1" fontWeight="bold" color="primary">
                            {title}
                        </Typography>
                    </Box>
                )}
                {children}
            </Container>
        </Box>
    );
}
