'use client';

import React from 'react';
import { Grid, Box, Typography, Card, CardContent, Chip, Divider } from '@mui/material';
import LeaveRequestForm from '@/components/Form/LeaveRequestForm';

// Mock history data
const MOCK_REQUESTS = [
    { id: 1, type: 'Annual Leave', startDate: '2023-11-01', endDate: '2023-11-03', status: 'Approved', reason: 'Family vacation' },
    { id: 2, type: 'Sick Leave', startDate: '2023-10-15', endDate: '2023-10-15', status: 'Approved', reason: 'Fever' },
    { id: 3, type: 'Unpaid Leave', startDate: '2023-12-24', endDate: '2023-12-26', status: 'Pending', reason: 'Personal matters' },
];

export default function LeaveRequestsPage() {
    const getStatusColor = (status: string) => {
        switch (status) {
            case 'Approved': return 'success';
            case 'Pending': return 'warning';
            case 'Rejected': return 'error';
            default: return 'default';
        }
    };

    return (
        <Box>
            <Typography variant="h5" fontWeight="bold" gutterBottom sx={{ mb: 3 }}>
                Leave Management
            </Typography>

            <Grid container spacing={3}>
                <Grid size={{ xs: 12, md: 5 }}>
                    <LeaveRequestForm />
                </Grid>

                <Grid size={{ xs: 12, md: 7 }}>
                    <Card sx={{ boxShadow: 1, borderRadius: 2 }}>
                        <CardContent>
                            <Typography variant="h6" fontWeight="bold" gutterBottom>
                                My Requests
                            </Typography>
                            <Divider sx={{ mb: 2 }} />

                            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
                                {MOCK_REQUESTS.map((req) => (
                                    <Box key={req.id} sx={{ p: 2, border: '1px solid #eee', borderRadius: 2 }}>
                                        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', mb: 1 }}>
                                            <Typography variant="subtitle1" fontWeight="bold">{req.type}</Typography>
                                            <Chip label={req.status} color={getStatusColor(req.status) as any} size="small" />
                                        </Box>
                                        <Typography variant="body2" color="text.secondary" gutterBottom>
                                            {new Date(req.startDate).toLocaleDateString()} - {new Date(req.endDate).toLocaleDateString()}
                                        </Typography>
                                        <Typography variant="body2">
                                            Reason: {req.reason}
                                        </Typography>
                                    </Box>
                                ))}
                            </Box>
                        </CardContent>
                    </Card>
                </Grid>
            </Grid>
        </Box>
    );
}
