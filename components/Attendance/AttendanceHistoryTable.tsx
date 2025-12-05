'use client';

import React from 'react';
import {
    Table,
    TableBody,
    TableCell,
    TableContainer,
    TableHead,
    TableRow,
    Paper,
    Chip,
    Typography,
    Box,
} from '@mui/material';
import { AttendanceRecord } from '@/hooks/useAttendance';

// Mock data for demonstration if no history is passed
const MOCK_HISTORY: AttendanceRecord[] = [
    { id: '1', employeeId: '1', type: 'CHECK_IN', timestamp: '2023-10-26T08:00:00Z', status: 'OnTime' },
    { id: '2', employeeId: '1', type: 'CHECK_OUT', timestamp: '2023-10-26T17:00:00Z', status: 'OnTime' },
    { id: '3', employeeId: '1', type: 'CHECK_IN', timestamp: '2023-10-25T08:15:00Z', status: 'Late' },
    { id: '4', employeeId: '1', type: 'CHECK_OUT', timestamp: '2023-10-25T17:00:00Z', status: 'OnTime' },
];

export default function AttendanceHistoryTable({ history = MOCK_HISTORY }: { history?: AttendanceRecord[] }) {
    const formatDate = (isoString: string) => {
        return new Date(isoString).toLocaleDateString();
    };

    const formatTime = (isoString: string) => {
        return new Date(isoString).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    };

    const getStatusColor = (status: string) => {
        switch (status) {
            case 'OnTime':
                return 'success';
            case 'Late':
                return 'warning';
            case 'EarlyLeave':
                return 'error';
            default:
                return 'default';
        }
    };

    return (
        <TableContainer component={Paper} sx={{ boxShadow: 1, borderRadius: 2 }}>
            <Box sx={{ p: 2, borderBottom: '1px solid rgba(224, 224, 224, 1)' }}>
                <Typography variant="h6" fontWeight="bold">
                    Attendance History
                </Typography>
            </Box>
            <Table>
                <TableHead>
                    <TableRow>
                        <TableCell>Date</TableCell>
                        <TableCell>Time</TableCell>
                        <TableCell>Type</TableCell>
                        <TableCell>Status</TableCell>
                        <TableCell>Location</TableCell>
                    </TableRow>
                </TableHead>
                <TableBody>
                    {history.map((record) => (
                        <TableRow key={record.id} hover>
                            <TableCell>{formatDate(record.timestamp)}</TableCell>
                            <TableCell sx={{ fontWeight: 'bold' }}>{formatTime(record.timestamp)}</TableCell>
                            <TableCell>
                                <Chip
                                    label={record.type?.replace('_', ' ')}
                                    color={record.type === 'CHECK_IN' ? 'primary' : 'secondary'}
                                    size="small"
                                    variant="outlined"
                                />
                            </TableCell>
                            <TableCell>
                                <Chip
                                    label={record.status}
                                    color={getStatusColor(record.status) as any}
                                    size="small"
                                />
                            </TableCell>
                            <TableCell>{record.location || 'Store 1'}</TableCell>
                        </TableRow>
                    ))}
                    {history.length === 0 && (
                        <TableRow>
                            <TableCell colSpan={5} align="center" sx={{ py: 3 }}>
                                <Typography color="text.secondary">No records found.</Typography>
                            </TableCell>
                        </TableRow>
                    )}
                </TableBody>
            </Table>
        </TableContainer>
    );
}
