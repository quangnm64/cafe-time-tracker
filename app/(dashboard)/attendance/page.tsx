'use client';

import React from 'react';
import { Grid, Box, Typography } from '@mui/material';
import ClockInOutButton from '@/components/Attendance/ClockInOutButton';
import AttendanceHistoryTable from '@/components/Attendance/AttendanceHistoryTable';
import { useAttendance } from '@/hooks/useAttendance';

export default function AttendancePage() {
    const { history } = useAttendance();

    return (
        <Box>
            <Typography variant="h5" fontWeight="bold" gutterBottom sx={{ mb: 3 }}>
                My Attendance
            </Typography>

            <Grid container spacing={3}>
                <Grid size={{ xs: 12, md: 4 }}>
                    <ClockInOutButton />

                    <Box sx={{ mt: 3, p: 2, bgcolor: 'info.light', color: 'info.contrastText', borderRadius: 2 }}>
                        <Typography variant="subtitle2" fontWeight="bold">Note:</Typography>
                        <Typography variant="body2">
                            Please ensure you are within the store premises before clocking in.
                            Your location will be recorded.
                        </Typography>
                    </Box>
                </Grid>

                <Grid size={{ xs: 12, md: 8 }}>
                    <AttendanceHistoryTable history={history.length > 0 ? history : undefined} />
                </Grid>
            </Grid>
        </Box>
    );
}
