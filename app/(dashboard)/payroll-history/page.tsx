'use client';

import React from 'react';
import {
    Box,
    Typography,
    Paper,
    Table,
    TableBody,
    TableCell,
    TableContainer,
    TableHead,
    TableRow,
    Button,
    Chip,
} from '@mui/material';
import { Download as DownloadIcon, Visibility as VisibilityIcon } from '@mui/icons-material';

const MOCK_PAYROLL = [
    { id: 1, month: 'October 2023', baseSalary: 8000000, bonus: 500000, deductions: 200000, total: 8300000, status: 'Paid' },
    { id: 2, month: 'September 2023', baseSalary: 8000000, bonus: 0, deductions: 0, total: 8000000, status: 'Paid' },
    { id: 3, month: 'August 2023', baseSalary: 8000000, bonus: 200000, deductions: 100000, total: 8100000, status: 'Paid' },
];

export default function PayrollHistoryPage() {
    const formatCurrency = (amount: number) => {
        return new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(amount);
    };

    return (
        <Box>
            <Typography variant="h5" fontWeight="bold" gutterBottom sx={{ mb: 3 }}>
                Payroll History
            </Typography>

            <TableContainer component={Paper} sx={{ boxShadow: 1, borderRadius: 2 }}>
                <Table>
                    <TableHead>
                        <TableRow>
                            <TableCell>Month</TableCell>
                            <TableCell align="right">Base Salary</TableCell>
                            <TableCell align="right">Bonus</TableCell>
                            <TableCell align="right">Deductions</TableCell>
                            <TableCell align="right">Total Received</TableCell>
                            <TableCell align="center">Status</TableCell>
                            <TableCell align="center">Actions</TableCell>
                        </TableRow>
                    </TableHead>
                    <TableBody>
                        {MOCK_PAYROLL.map((row) => (
                            <TableRow key={row.id} hover>
                                <TableCell sx={{ fontWeight: 'bold' }}>{row.month}</TableCell>
                                <TableCell align="right">{formatCurrency(row.baseSalary)}</TableCell>
                                <TableCell align="right" sx={{ color: 'success.main' }}>+{formatCurrency(row.bonus)}</TableCell>
                                <TableCell align="right" sx={{ color: 'error.main' }}>-{formatCurrency(row.deductions)}</TableCell>
                                <TableCell align="right" sx={{ fontWeight: 'bold', color: 'primary.main' }}>
                                    {formatCurrency(row.total)}
                                </TableCell>
                                <TableCell align="center">
                                    <Chip label={row.status} color="success" size="small" variant="outlined" />
                                </TableCell>
                                <TableCell align="center">
                                    <Button startIcon={<VisibilityIcon />} size="small" sx={{ mr: 1 }}>
                                        View
                                    </Button>
                                    <Button startIcon={<DownloadIcon />} size="small" color="secondary">
                                        Slip
                                    </Button>
                                </TableCell>
                            </TableRow>
                        ))}
                    </TableBody>
                </Table>
            </TableContainer>
        </Box>
    );
}
