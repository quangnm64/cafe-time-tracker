'use client';

import React from 'react';
import { Grid, Paper, Typography, Box, Button, Card, CardContent, Divider } from '@mui/material';
import { AccessTime, EventNote, AttachMoney, ArrowForward } from '@mui/icons-material';
import Link from 'next/link';
import { useAuth } from '@/context/AuthContext';

export default function DashboardPage() {
    const { user } = useAuth();

    return (
        <Box>
            <Typography variant="h6" gutterBottom sx={{ mb: 3 }}>
                Welcome back, {user?.name}!
            </Typography>

            <Grid container spacing={3}>
                {/* Attendance Widget */}
                <Grid size={{ xs: 12, md: 6, lg: 4 }}>
                    <Card sx={{ height: '100%' }}>
                        <CardContent>
                            <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                                <AccessTime color="primary" sx={{ mr: 1 }} />
                                <Typography variant="h6">Today's Attendance</Typography>
                            </Box>
                            <Divider sx={{ mb: 2 }} />

                            <Box sx={{ textAlign: 'center', py: 2 }}>
                                <Typography variant="body1" color="text.secondary" gutterBottom>
                                    Current Status
                                </Typography>
                                <Typography variant="h4" fontWeight="bold" color="text.secondary">
                                    -- : --
                                </Typography>
                                <Typography variant="caption" color="text.secondary">
                                    Not Checked In
                                </Typography>
                            </Box>

                            <Box sx={{ mt: 2, display: 'flex', justifyContent: 'center' }}>
                                <Button variant="contained" component={Link} href="/attendance">
                                    Go to Attendance
                                </Button>
                            </Box>
                        </CardContent>
                    </Card>
                </Grid>

                {/* Schedule Widget */}
                <Grid size={{ xs: 12, md: 6, lg: 4 }}>
                    <Card sx={{ height: '100%' }}>
                        <CardContent>
                            <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                                <EventNote color="secondary" sx={{ mr: 1 }} />
                                <Typography variant="h6">Upcoming Schedule</Typography>
                            </Box>
                            <Divider sx={{ mb: 2 }} />

                            <Box sx={{ py: 1 }}>
                                <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
                                    <Typography variant="body2" fontWeight="bold">Today</Typography>
                                    <Typography variant="body2">06:00 - 14:00</Typography>
                                </Box>
                                <Typography variant="caption" color="text.secondary">Morning Shift</Typography>
                            </Box>

                            <Box sx={{ py: 1, mt: 1, bgcolor: 'action.hover', borderRadius: 1, px: 1 }}>
                                <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
                                    <Typography variant="body2" fontWeight="bold">Tomorrow</Typography>
                                    <Typography variant="body2">14:00 - 22:00</Typography>
                                </Box>
                                <Typography variant="caption" color="text.secondary">Afternoon Shift</Typography>
                            </Box>
                        </CardContent>
                    </Card>
                </Grid>

                {/* Monthly Summary Widget */}
                <Grid size={{ xs: 12, md: 6, lg: 4 }}>
                    <Card sx={{ height: '100%' }}>
                        <CardContent>
                            <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                                <AttachMoney color="success" sx={{ mr: 1 }} />
                                <Typography variant="h6">This Month</Typography>
                            </Box>
                            <Divider sx={{ mb: 2 }} />

                            <Grid container spacing={2}>
                                <Grid size={{ xs: 6 }}>
                                    <Box sx={{ textAlign: 'center' }}>
                                        <Typography variant="h4" color="primary.main" fontWeight="bold">22</Typography>
                                        <Typography variant="caption" color="text.secondary">Work Days</Typography>
                                    </Box>
                                </Grid>
                                <Grid size={{ xs: 6 }}>
                                    <Box sx={{ textAlign: 'center' }}>
                                        <Typography variant="h4" color="error.main" fontWeight="bold">1</Typography>
                                        <Typography variant="caption" color="text.secondary">Leave Days</Typography>
                                    </Box>
                                </Grid>
                            </Grid>

                            <Box sx={{ mt: 3, textAlign: 'right' }}>
                                <Button endIcon={<ArrowForward />} component={Link} href="/payroll-history" size="small">
                                    View Payroll
                                </Button>
                            </Box>
                        </CardContent>
                    </Card>
                </Grid>
            </Grid>
        </Box>
    );
}
