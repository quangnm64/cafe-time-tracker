'use client';

import React, { useState, useEffect } from 'react';
import { Button, Box, Typography, CircularProgress } from '@mui/material';
import { AccessTime, ExitToApp } from '@mui/icons-material';
import { useAttendance } from '@/hooks/useAttendance';

export default function ClockInOutButton() {
    const { isCheckedIn, isLoading, clockIn, clockOut } = useAttendance();
    const [currentTime, setCurrentTime] = useState(new Date());

    useEffect(() => {
        const timer = setInterval(() => {
            setCurrentTime(new Date());
        }, 1000);
        return () => clearInterval(timer);
    }, []);

    const handleClockAction = () => {
        if (isCheckedIn) {
            clockOut();
        } else {
            clockIn();
        }
    };

    return (
        <Box sx={{ textAlign: 'center', p: 3, bgcolor: 'background.paper', borderRadius: 2, boxShadow: 1 }}>
            <Typography variant="h3" fontWeight="bold" color="text.primary" gutterBottom>
                {currentTime.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' })}
            </Typography>
            <Typography variant="subtitle1" color="text.secondary" sx={{ mb: 3 }}>
                {currentTime.toLocaleDateString([], { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}
            </Typography>

            <Button
                variant="contained"
                color={isCheckedIn ? 'error' : 'primary'}
                size="large"
                onClick={handleClockAction}
                disabled={isLoading}
                startIcon={isLoading ? <CircularProgress size={20} color="inherit" /> : isCheckedIn ? <ExitToApp /> : <AccessTime />}
                sx={{
                    borderRadius: '50px',
                    px: 6,
                    py: 2,
                    fontSize: '1.2rem',
                    fontWeight: 'bold',
                    boxShadow: 3,
                    minWidth: 200,
                }}
            >
                {isLoading ? 'Processing...' : isCheckedIn ? 'Clock Out' : 'Clock In'}
            </Button>

            <Typography variant="body2" color="text.secondary" sx={{ mt: 2 }}>
                {isCheckedIn ? 'You are currently working.' : 'You are currently off duty.'}
            </Typography>
        </Box>
    );
}
