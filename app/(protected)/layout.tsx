'use client';
import { useState, ReactNode } from 'react';
import { Box, Toolbar } from '@mui/material';
import Navbar from '@/components/Navbar';
import Sidebar from '@/components/Sidebar';
import ProtectedRoute from '@/components/ProtectedRoute';

const drawerWidth = 240;

interface ProtectedLayoutProps {
    children: ReactNode;
}

export default function ProtectedLayout({ children }: ProtectedLayoutProps) {
    const [mobileOpen, setMobileOpen] = useState<boolean>(false);

    const handleDrawerToggle = () => {
        setMobileOpen(!mobileOpen);
    };

    return (
        <ProtectedRoute>
            <Box sx={{ display: 'flex' }}>
                <Navbar onMenuClick={handleDrawerToggle} />
                <Box
                    component="nav"
                    sx={{ width: { sm: drawerWidth }, flexShrink: { sm: 0 } }}
                >
                    <Sidebar
                        mobileOpen={mobileOpen}
                        onMobileClose={handleDrawerToggle}
                    />
                </Box>
                <Box
                    component="main"
                    sx={{
                        flexGrow: 1,
                        p: 3,
                        width: { sm: `calc(100% - ${drawerWidth}px)` },
                        bgcolor: 'background.default',
                        minHeight: '100vh',
                    }}
                >
                    <Toolbar />
                    {children}
                </Box>
            </Box>
        </ProtectedRoute>
    );
}
