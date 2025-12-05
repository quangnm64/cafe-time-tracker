'use client';

import React, { useState } from 'react';
import {
    Box,
    Typography,
    Tabs,
    Tab,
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

interface TabPanelProps {
    children?: React.ReactNode;
    index: number;
    value: number;
}

function TabPanel(props: TabPanelProps) {
    const { children, value, index, ...other } = props;

    return (
        <div
            role="tabpanel"
            hidden={value !== index}
            id={`simple-tabpanel-${index}`}
            aria-labelledby={`simple-tab-${index}`}
            {...other}
        >
            {value === index && <Box sx={{ p: 3 }}>{children}</Box>}
        </div>
    );
}

const MOCK_LEAVE_REQUESTS = [
    { id: 1, employee: 'Nguyen Van A', type: 'Annual Leave', dates: '2023-11-01 - 2023-11-03', status: 'Pending' },
    { id: 2, employee: 'Tran Thi B', type: 'Sick Leave', dates: '2023-10-27', status: 'Pending' },
];

const MOCK_EXPLANATIONS = [
    { id: 1, employee: 'Le Van C', date: '2023-10-25', reason: 'Forgot to clock out', status: 'Pending' },
];

export default function ApprovalCenterPage() {
    const [value, setValue] = useState(0);

    const handleChange = (event: React.SyntheticEvent, newValue: number) => {
        setValue(newValue);
    };

    return (
        <Box>
            <Typography variant="h5" fontWeight="bold" gutterBottom sx={{ mb: 3 }}>
                Approval Center
            </Typography>

            <Box sx={{ borderBottom: 1, borderColor: 'divider' }}>
                <Tabs value={value} onChange={handleChange} aria-label="approval tabs">
                    <Tab label="Leave Requests" />
                    <Tab label="Work Explanations" />
                </Tabs>
            </Box>

            <TabPanel value={value} index={0}>
                <TableContainer component={Paper} sx={{ boxShadow: 1, borderRadius: 2 }}>
                    <Table>
                        <TableHead>
                            <TableRow>
                                <TableCell>Employee</TableCell>
                                <TableCell>Type</TableCell>
                                <TableCell>Dates</TableCell>
                                <TableCell>Status</TableCell>
                                <TableCell>Actions</TableCell>
                            </TableRow>
                        </TableHead>
                        <TableBody>
                            {MOCK_LEAVE_REQUESTS.map((row) => (
                                <TableRow key={row.id} hover>
                                    <TableCell sx={{ fontWeight: 'bold' }}>{row.employee}</TableCell>
                                    <TableCell>{row.type}</TableCell>
                                    <TableCell>{row.dates}</TableCell>
                                    <TableCell>
                                        <Chip label={row.status} color="warning" size="small" />
                                    </TableCell>
                                    <TableCell>
                                        <Button size="small" color="success" sx={{ mr: 1 }}>Approve</Button>
                                        <Button size="small" color="error">Reject</Button>
                                    </TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                </TableContainer>
            </TabPanel>

            <TabPanel value={value} index={1}>
                <TableContainer component={Paper} sx={{ boxShadow: 1, borderRadius: 2 }}>
                    <Table>
                        <TableHead>
                            <TableRow>
                                <TableCell>Employee</TableCell>
                                <TableCell>Date</TableCell>
                                <TableCell>Reason</TableCell>
                                <TableCell>Status</TableCell>
                                <TableCell>Actions</TableCell>
                            </TableRow>
                        </TableHead>
                        <TableBody>
                            {MOCK_EXPLANATIONS.map((row) => (
                                <TableRow key={row.id} hover>
                                    <TableCell sx={{ fontWeight: 'bold' }}>{row.employee}</TableCell>
                                    <TableCell>{row.date}</TableCell>
                                    <TableCell>{row.reason}</TableCell>
                                    <TableCell>
                                        <Chip label={row.status} color="warning" size="small" />
                                    </TableCell>
                                    <TableCell>
                                        <Button size="small" color="success" sx={{ mr: 1 }}>Approve</Button>
                                        <Button size="small" color="error">Reject</Button>
                                    </TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                </TableContainer>
            </TabPanel>
        </Box>
    );
}
