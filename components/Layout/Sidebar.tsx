'use client';

import React, { useState } from 'react';
import {
    Box,
    Drawer,
    List,
    ListItem,
    ListItemButton,
    ListItemIcon,
    ListItemText,
    IconButton,
    Typography,
    Divider,
    Avatar,
    Menu,
    MenuItem,
    useMediaQuery,
    useTheme,
} from '@mui/material';
import {
    Dashboard as DashboardIcon,
    AccessTime as AttendanceIcon,
    EventNote as LeaveIcon,
    AttachMoney as PayrollIcon,
    Schedule as ScheduleIcon,
    CheckCircle as ApprovalIcon,
    Store as StoreIcon,
    Menu as MenuIcon,
    Person as PersonIcon,
    Logout as LogoutIcon,
} from '@mui/icons-material';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { useAuth } from '@/context/AuthContext';

const DRAWER_WIDTH = 280;

interface NavItem {
    label: string;
    path: string;
    icon: React.ReactNode;
    roles: string[];
}

const NAV_ITEMS: NavItem[] = [
    { label: 'Dashboard', path: '/', icon: <DashboardIcon />, roles: ['Staff', 'Manager', 'Admin'] },
    { label: 'Attendance', path: '/attendance', icon: <AttendanceIcon />, roles: ['Staff', 'Manager', 'Admin'] },
    { label: 'Leave Requests', path: '/leave-requests', icon: <LeaveIcon />, roles: ['Staff', 'Manager', 'Admin'] },
    { label: 'Payroll History', path: '/payroll-history', icon: <PayrollIcon />, roles: ['Staff', 'Manager', 'Admin'] },
    { label: 'Schedule Management', path: '/schedule-management', icon: <ScheduleIcon />, roles: ['Manager', 'Admin'] },
    { label: 'Approval Center', path: '/approval-center', icon: <ApprovalIcon />, roles: ['Manager', 'Admin'] },
    { label: 'Store Management', path: '/store-management', icon: <StoreIcon />, roles: ['Admin'] },
];

export default function Sidebar({ children }: { children: React.ReactNode }) {
    const { user, logout } = useAuth();
    const pathname = usePathname();
    const router = useRouter();
    const theme = useTheme();
    const isMobile = useMediaQuery(theme.breakpoints.down('md'));
    const [mobileOpen, setMobileOpen] = useState(false);
    const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);

    const handleDrawerToggle = () => {
        setMobileOpen(!mobileOpen);
    };

    const handleMenuOpen = (event: React.MouseEvent<HTMLElement>) => {
        setAnchorEl(event.currentTarget);
    };

    const handleMenuClose = () => {
        setAnchorEl(null);
    };

    const handleLogout = () => {
        logout();
        router.push('/login');
    };

    const filteredNavItems = NAV_ITEMS.filter((item) => user && item.roles.includes(user.role));

    const drawerContent = (
        <Box sx={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
            <Box sx={{ p: 3, display: 'flex', alignItems: 'center', gap: 2 }}>
                <Avatar src="/images/logo.png" alt="Logo" sx={{ width: 40, height: 40 }} />
                <Typography variant="h6" fontWeight="bold" color="primary">
                    Coffee Track
                </Typography>
            </Box>
            <Divider />
            <List sx={{ flexGrow: 1, px: 2 }}>
                {filteredNavItems.map((item) => {
                    const isActive = pathname === item.path;
                    return (
                        <ListItem key={item.path} disablePadding sx={{ mb: 1 }}>
                            <ListItemButton
                                component={Link}
                                href={item.path}
                                selected={isActive}
                                onClick={() => isMobile && setMobileOpen(false)}
                                sx={{
                                    borderRadius: 2,
                                    '&.Mui-selected': {
                                        bgcolor: 'primary.light',
                                        color: 'primary.main',
                                        '&:hover': {
                                            bgcolor: 'primary.light',
                                        },
                                        '& .MuiListItemIcon-root': {
                                            color: 'primary.main',
                                        },
                                    },
                                }}
                            >
                                <ListItemIcon sx={{ minWidth: 40, color: isActive ? 'primary.main' : 'text.secondary' }}>
                                    {item.icon}
                                </ListItemIcon>
                                <ListItemText primary={item.label} primaryTypographyProps={{ fontWeight: isActive ? 600 : 400 }} />
                            </ListItemButton>
                        </ListItem>
                    );
                })}
            </List>
            <Divider />
            <Box sx={{ p: 2 }}>
                <ListItemButton
                    onClick={handleMenuOpen}
                    sx={{ borderRadius: 2, display: 'flex', alignItems: 'center', gap: 2 }}
                >
                    <Avatar sx={{ width: 32, height: 32 }}>{user?.name?.charAt(0)}</Avatar>
                    <Box sx={{ overflow: 'hidden' }}>
                        <Typography variant="subtitle2" noWrap>
                            {user?.name}
                        </Typography>
                        <Typography variant="caption" color="text.secondary" noWrap>
                            {user?.role}
                        </Typography>
                    </Box>
                </ListItemButton>
                <Menu
                    anchorEl={anchorEl}
                    open={Boolean(anchorEl)}
                    onClose={handleMenuClose}
                    anchorOrigin={{ vertical: 'top', horizontal: 'center' }}
                    transformOrigin={{ vertical: 'bottom', horizontal: 'center' }}
                >
                    <MenuItem onClick={handleMenuClose}>
                        <ListItemIcon>
                            <PersonIcon fontSize="small" />
                        </ListItemIcon>
                        Profile
                    </MenuItem>
                    <MenuItem onClick={handleLogout}>
                        <ListItemIcon>
                            <LogoutIcon fontSize="small" />
                        </ListItemIcon>
                        Logout
                    </MenuItem>
                </Menu>
            </Box>
        </Box>
    );

    if (!user) {
        return <>{children}</>; // Don't show sidebar if not logged in (e.g. login page)
    }

    return (
        <Box sx={{ display: 'flex' }}>
            {isMobile && (
                <IconButton
                    color="inherit"
                    aria-label="open drawer"
                    edge="start"
                    onClick={handleDrawerToggle}
                    sx={{ position: 'fixed', top: 16, left: 16, zIndex: 1200, bgcolor: 'background.paper', boxShadow: 1 }}
                >
                    <MenuIcon />
                </IconButton>
            )}

            <Box
                component="nav"
                sx={{ width: { md: DRAWER_WIDTH }, flexShrink: { md: 0 } }}
            >
                {/* Mobile Drawer */}
                <Drawer
                    variant="temporary"
                    open={mobileOpen}
                    onClose={handleDrawerToggle}
                    ModalProps={{ keepMounted: true }}
                    sx={{
                        display: { xs: 'block', md: 'none' },
                        '& .MuiDrawer-paper': { boxSizing: 'border-box', width: DRAWER_WIDTH },
                    }}
                >
                    {drawerContent}
                </Drawer>
                {/* Desktop Drawer */}
                <Drawer
                    variant="permanent"
                    sx={{
                        display: { xs: 'none', md: 'block' },
                        '& .MuiDrawer-paper': { boxSizing: 'border-box', width: DRAWER_WIDTH, borderRight: '1px solid rgba(0,0,0,0.08)' },
                    }}
                    open
                >
                    {drawerContent}
                </Drawer>
            </Box>

            <Box
                component="main"
                sx={{
                    flexGrow: 1,
                    width: { md: `calc(100% - ${DRAWER_WIDTH}px)` },
                    minHeight: '100vh',
                    bgcolor: 'background.default',
                }}
            >
                {children}
            </Box>
        </Box>
    );
}
