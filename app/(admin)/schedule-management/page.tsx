'use client';

import React, { useState } from 'react';
import {
    Box,
    Typography,
    Paper,
    Grid,
    Button,
    Table,
    TableBody,
    TableCell,
    TableContainer,
    TableHead,
    TableRow,
    MenuItem,
    TextField,
    Chip,
} from '@mui/material';
import { Add as AddIcon } from '@mui/icons-material';
import { useSystemData } from '@/context/SystemContext';

// Mock schedule data
const MOCK_SCHEDULE = [
    { id: 1, employeeName: 'Nguyen Van A', date: '2023-10-27', shift: 'Morning Shift', store: 'District 1' },
    { id: 2, employeeName: 'Tran Thi B', date: '2023-10-27', shift: 'Afternoon Shift', store: 'District 1' },
    { id: 3, employeeName: 'Le Van C', date: '2023-10-28', shift: 'Full Day', store: 'District 1' },
];

export default function ScheduleManagementPage() {
    const { stores } = useSystemData();
    const [selectedStore, setSelectedStore] = useState(stores[0]?.id || '');
    const [selectedDate, setSelectedDate] = useState(new Date().toISOString().split('T')[0]);

    return (
        <Box>
            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
                <Typography variant="h5" fontWeight="bold">
                    Work Schedule
                </Typography>
                <Button variant="contained" startIcon={<AddIcon />}>
                    Add Shift
                </Button>
            </Box>

            <Paper sx={{ p: 2, mb: 3 }}>
                <Grid container spacing={2} alignItems="center">
                    <Grid size={{ xs: 12, md: 4 }}>
                        <TextField
                            select
                            fullWidth
                            label="Select Store"
                            value={selectedStore}
                            onChange={(e) => setSelectedStore(e.target.value)}
                        >
                            {stores.map((store) => (
                                <MenuItem key={store.id} value={store.id}>
                                    {store.name}
                                </MenuItem>
                            ))}
                        </TextField>
                    </Grid>
                    <Grid size={{ xs: 12, md: 4 }}>
                        <TextField
                            fullWidth
                            label="Date"
                            type="date"
                            InputLabelProps={{ shrink: true }}
                            value={selectedDate}
                            onChange={(e) => setSelectedDate(e.target.value)}
                        />
                    </Grid>
                </Grid>
            </Paper>

            <TableContainer component={Paper} sx={{ boxShadow: 1, borderRadius: 2 }}>
                <Table>
                    <TableHead>
                        <TableRow>
                            <TableCell>Employee</TableCell>
                            <TableCell>Date</TableCell>
                            <TableCell>Shift</TableCell>
                            <TableCell>Store</TableCell>
                            <TableCell>Actions</TableCell>
                        </TableRow>
                    </TableHead>
                    <TableBody>
                        {MOCK_SCHEDULE.map((item) => (
                            <TableRow key={item.id} hover>
                                <TableCell sx={{ fontWeight: 'bold' }}>{item.employeeName}</TableCell>
                                <TableCell>{item.date}</TableCell>
                                <TableCell>
                                    <Chip label={item.shift} color="primary" variant="outlined" size="small" />
                                </TableCell>
                                <TableCell>{item.store}</TableCell>
                                <TableCell>
                                    <Button size="small" color="primary">Edit</Button>
                                    <Button size="small" color="error">Delete</Button>
                                </TableCell>
                            </TableRow>
                        ))}
                    </TableBody>
                </Table>
            </TableContainer>
        </Box>
    );
}
