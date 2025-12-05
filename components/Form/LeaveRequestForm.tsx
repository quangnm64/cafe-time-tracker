'use client';

import React, { useState } from 'react';
import {
    Box,
    TextField,
    MenuItem,
    Button,
    Grid,
    Typography,
    Alert,
} from '@mui/material';
import { leaveTypes } from '@/data/leaveTypes';

export default function LeaveRequestForm() {
    const [leaveTypeId, setLeaveTypeId] = useState('');
    const [startDate, setStartDate] = useState('');
    const [endDate, setEndDate] = useState('');
    const [reason, setReason] = useState('');
    const [success, setSuccess] = useState(false);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        // Simulate API call
        await new Promise((resolve) => setTimeout(resolve, 1000));
        setSuccess(true);
        // Reset form
        setLeaveTypeId('');
        setStartDate('');
        setEndDate('');
        setReason('');

        setTimeout(() => setSuccess(false), 3000);
    };

    return (
        <Box component="form" onSubmit={handleSubmit} sx={{ p: 3, bgcolor: 'background.paper', borderRadius: 2, boxShadow: 1 }}>
            <Typography variant="h6" fontWeight="bold" gutterBottom>
                New Leave Request
            </Typography>

            {success && (
                <Alert severity="success" sx={{ mb: 2 }}>
                    Leave request submitted successfully!
                </Alert>
            )}

            <Grid container spacing={2}>
                <Grid size={{ xs: 12 }}>
                    <TextField
                        select
                        fullWidth
                        label="Leave Type"
                        value={leaveTypeId}
                        onChange={(e) => setLeaveTypeId(e.target.value)}
                        required
                    >
                        {leaveTypes.map((type) => (
                            <MenuItem key={type.id} value={type.id}>
                                {type.name}
                            </MenuItem>
                        ))}
                    </TextField>
                </Grid>
                <Grid size={{ xs: 12, sm: 6 }}>
                    <TextField
                        fullWidth
                        label="Start Date"
                        type="date"
                        InputLabelProps={{ shrink: true }}
                        value={startDate}
                        onChange={(e) => setStartDate(e.target.value)}
                        required
                    />
                </Grid>
                <Grid size={{ xs: 12, sm: 6 }}>
                    <TextField
                        fullWidth
                        label="End Date"
                        type="date"
                        InputLabelProps={{ shrink: true }}
                        value={endDate}
                        onChange={(e) => setEndDate(e.target.value)}
                        required
                    />
                </Grid>
                <Grid size={{ xs: 12 }}>
                    <TextField
                        fullWidth
                        label="Reason"
                        multiline
                        rows={3}
                        value={reason}
                        onChange={(e) => setReason(e.target.value)}
                        required
                    />
                </Grid>
                <Grid size={{ xs: 12 }}>
                    <Button type="submit" variant="contained" fullWidth size="large">
                        Submit Request
                    </Button>
                </Grid>
            </Grid>
        </Box>
    );
}
