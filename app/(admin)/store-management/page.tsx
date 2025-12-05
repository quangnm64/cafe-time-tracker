'use client';

import React from 'react';
import {
    Box,
    Typography,
    Paper,
    Grid,
    Card,
    CardContent,
    Button,
    Divider,
} from '@mui/material';
import { Add as AddIcon, Store as StoreIcon, Edit as EditIcon } from '@mui/icons-material';
import { useSystemData } from '@/context/SystemContext';

export default function StoreManagementPage() {
    const { stores } = useSystemData();

    return (
        <Box>
            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
                <Typography variant="h5" fontWeight="bold">
                    Store Management
                </Typography>
                <Button variant="contained" startIcon={<AddIcon />}>
                    Add New Store
                </Button>
            </Box>

            <Grid container spacing={3}>
                {stores.map((store) => (
                    <Grid size={{ xs: 12, md: 6, lg: 4 }} key={store.id}>
                        <Card sx={{ height: '100%', boxShadow: 2, borderRadius: 2 }}>
                            <CardContent>
                                <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                                    <StoreIcon color="primary" sx={{ mr: 1, fontSize: 30 }} />
                                    <Typography variant="h6" fontWeight="bold">
                                        {store.name}
                                    </Typography>
                                </Box>
                                <Divider sx={{ mb: 2 }} />
                                <Typography variant="body2" color="text.secondary" paragraph>
                                    <strong>Address:</strong> {store.address}
                                </Typography>
                                <Typography variant="body2" color="text.secondary" paragraph>
                                    <strong>Phone:</strong> {store.phone}
                                </Typography>

                                <Box sx={{ mt: 2, display: 'flex', justifyContent: 'flex-end' }}>
                                    <Button startIcon={<EditIcon />} size="small">
                                        Edit Details
                                    </Button>
                                </Box>
                            </CardContent>
                        </Card>
                    </Grid>
                ))}
            </Grid>
        </Box>
    );
}
