'use client';

import React, { useState } from 'react';
import { 
  AppBar, Toolbar, Typography, IconButton, Avatar, Box, Badge, 
  Menu, MenuItem, ListItemIcon, ListItemText, Divider, Button
} from '@mui/material';
import NotificationsIcon from '@mui/icons-material/Notifications';
import MenuIcon from '@mui/icons-material/Menu';
import LogoutIcon from '@mui/icons-material/Logout';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import ErrorIcon from '@mui/icons-material/Error';
import InfoIcon from '@mui/icons-material/Info';

import { logout } from '@/services/auth';
import ThemeToggle from './ThemeToggle';
import { useNotification } from './Providers'; // Asegúrate de que la ruta sea correcta

interface NavbarProps {
  onMenuClick: () => void;
}

export default function Navbar({ onMenuClick }: NavbarProps) {
  const { notifications, markAsRead, clearNotifications } = useNotification();
  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
  
  const open = Boolean(anchorEl);
  const unreadCount = notifications.filter(n => !n.read).length;

  const handleOpen = (event: React.MouseEvent<HTMLElement>) => {
    setAnchorEl(event.currentTarget);
    markAsRead(); // Limpia el badge rojo al abrir
  };

  const handleClose = () => setAnchorEl(null);

  return (
    <AppBar position="fixed" sx={{ zIndex: (theme) => theme.zIndex.drawer + 1 }}>
      <Toolbar>
        <IconButton
          color="inherit"
          edge="start"
          onClick={onMenuClick}
          sx={{ mr: 2, display: { sm: 'none' } }}
        >
          <MenuIcon />
        </IconButton>

        <Typography variant="h6" noWrap component="div" sx={{ flexGrow: 1, fontWeight: 'bold' }}>
          Innomia Pulse
        </Typography>

        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
          
          {/* CAMPANA DE NOTIFICACIONES */}
          <IconButton color="inherit" onClick={handleOpen}>
            <Badge badgeContent={unreadCount} color="error">
              <NotificationsIcon />
            </Badge>
          </IconButton>

          <Menu
            anchorEl={anchorEl}
            open={open}
            onClose={handleClose}
            transformOrigin={{ horizontal: 'right', vertical: 'top' }}
            anchorOrigin={{ horizontal: 'right', vertical: 'bottom' }}
            PaperProps={{ 
              sx: { width: 320, mt: 1.5, maxHeight: 480, overflow: 'auto' } 
            }}
          >
            <Box sx={{ p: 2, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <Typography variant="subtitle2" fontWeight="bold">Notificaciones</Typography>
              {notifications.length > 0 && (
                <Button size="small" onClick={clearNotifications} sx={{ fontSize: '0.7rem' }}>
                  Borrar todas
                </Button>
              )}
            </Box>
            <Divider />
            
            {notifications.length > 0 ? (
              notifications.map((n) => (
                <MenuItem key={n.id} onClick={handleClose} sx={{ py: 1.5 }}>
                  <ListItemIcon>
                    {n.severity === 'success' && <CheckCircleIcon color="success" fontSize="small" />}
                    {n.severity === 'error' && <ErrorIcon color="error" fontSize="small" />}
                    {n.severity === 'info' && <InfoIcon color="info" fontSize="small" />}
                  </ListItemIcon>
                  <ListItemText
                    primary={n.message}
                    secondary={getRelativeTime(n.date)}
                    primaryTypographyProps={{ variant: 'body2', sx: { whiteSpace: 'normal' } }}
                    secondaryTypographyProps={{ variant: 'caption' }}
                  />
                </MenuItem>
              ))
            ) : (
              <Box sx={{ p: 3, textAlign: 'center' }}>
                <Typography variant="body2" color="text.secondary">No hay notificaciones nuevas</Typography>
              </Box>
            )}
          </Menu>

          <ThemeToggle />
          
          <Avatar sx={{ width: 32, height: 32, bgcolor: 'secondary.main', ml: 1 }}>A</Avatar>

          <IconButton color="inherit" onClick={logout} title="Cerrar Sesión">
            <LogoutIcon />
          </IconButton>
        </Box>
      </Toolbar>
    </AppBar>
  );
}

// --- FUNCIÓN AUXILIAR DE TIEMPO ---
function getRelativeTime(date: Date) {
  try {
    const now = new Date();
    const diffInSeconds = Math.floor((now.getTime() - new Date(date).getTime()) / 1000);

    if (diffInSeconds < 60) return 'ahora mismo';
    const diffInMinutes = Math.floor(diffInSeconds / 60);
    if (diffInMinutes < 60) return `hace ${diffInMinutes} min`;
    const diffInHours = Math.floor(diffInMinutes / 60);
    if (diffInHours < 24) return `hace ${diffInHours} h`;
    return new Date(date).toLocaleDateString();
  } catch (e) {
    return 'hace un momento';
  }
}