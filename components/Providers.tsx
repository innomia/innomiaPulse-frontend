'use client';

import React, { ReactNode, createContext, useContext, useEffect, useMemo, useState } from 'react';
import { ThemeProvider } from '@mui/material/styles';
import CssBaseline from '@mui/material/CssBaseline';
import Snackbar from '@mui/material/Snackbar';
import Alert, { AlertColor } from '@mui/material/Alert';
import { getTheme } from '@/theme/theme';
import { LocalizationProvider } from '@mui/x-date-pickers';
import { AdapterDateFns } from '@mui/x-date-pickers/AdapterDateFnsV3';

// --- TIPOS ---
export type Preference = 'light' | 'dark' | 'system';
export type EffectiveMode = 'light' | 'dark';

export interface NotificationItem {
  id: string;
  message: string;
  severity: AlertColor;
  date: Date;
  read: boolean;
}

type NotifyOptions = { message: string; severity?: AlertColor; duration?: number };

interface ColorModeContextValue {
  setPreference: (p: Preference) => void;
  toggleColorMode: () => void;
  preference: Preference;
  effectiveMode: EffectiveMode;
}

interface NotificationContextValue {
  showNotification: (opts: NotifyOptions) => void;
  notifications: NotificationItem[];
  markAsRead: () => void;
  clearNotifications: () => void;
}

// --- CONTEXTOS ---
const ColorModeContext = createContext<ColorModeContextValue | undefined>(undefined);
const NotificationContext = createContext<NotificationContextValue | undefined>(undefined);

// --- HOOKS ---
export function useColorMode() {
  const context = useContext(ColorModeContext);
  if (!context) throw new Error("useColorMode debe usarse dentro de Providers");
  return context;
}

export function useNotification() {
  const context = useContext(NotificationContext);
  if (!context) throw new Error("useNotification debe usarse dentro de Providers");
  return context;
}

// --- COMPONENTE PRINCIPAL ---
export default function Providers({ children }: { children: ReactNode }) {
  // --- Lógica de Tema ---
  const [preference, setPreference] = useState<Preference>('system');
  const [systemPrefDark, setSystemPrefDark] = useState<boolean>(false);

  useEffect(() => {
    const stored = typeof window !== 'undefined' ? (localStorage.getItem('theme') as Preference | null) : null;
    if (stored) setPreference(stored);

    if (typeof window !== 'undefined' && window.matchMedia) {
      const m = window.matchMedia('(prefers-color-scheme: dark)');
      setSystemPrefDark(m.matches);
      const handle = (e: MediaQueryListEvent) => setSystemPrefDark(e.matches);
      m.addEventListener('change', handle);
      return () => m.removeEventListener('change', handle);
    }
  }, []);

  useEffect(() => {
    if (typeof window !== 'undefined') localStorage.setItem('theme', preference);
  }, [preference]);

  const effectiveMode = useMemo<EffectiveMode>(() => {
    if (preference === 'system') return systemPrefDark ? 'dark' : 'light';
    return preference;
  }, [preference, systemPrefDark]);

  const colorModeValue = useMemo(() => ({
    preference,
    effectiveMode,
    setPreference: (p: Preference) => setPreference(p),
    toggleColorMode: () => setPreference(prev => (effectiveMode === 'light' ? 'dark' : 'light')),
  }), [preference, effectiveMode]);

  const theme = useMemo(() => getTheme(effectiveMode), [effectiveMode]);

  // --- Lógica de Notificaciones ---
  const [notifications, setNotifications] = useState<NotificationItem[]>([]);
  const [snackOpen, setSnackOpen] = useState(false);
  const [snackData, setSnackData] = useState({ message: '', severity: 'info' as AlertColor });

  const showNotification = ({ message, severity = 'info' }: NotifyOptions) => {
    const newNotif: NotificationItem = {
      id: Math.random().toString(36).substr(2, 9),
      message,
      severity,
      date: new Date(),
      read: false,
    };
    setNotifications(prev => [newNotif, ...prev]);
    setSnackData({ message, severity });
    setSnackOpen(true);
  };

  const notificationValue = useMemo(() => ({
    notifications,
    showNotification,
    markAsRead: () => setNotifications(prev => prev.map(n => ({ ...n, read: true }))),
    clearNotifications: () => setNotifications([]),
  }), [notifications]);

  return (
    <ColorModeContext.Provider value={colorModeValue}>
      <NotificationContext.Provider value={notificationValue}>
        <ThemeProvider theme={theme}>
          <LocalizationProvider dateAdapter={AdapterDateFns}>
            <CssBaseline />
            {children}

            <Snackbar
              open={snackOpen}
              autoHideDuration={4000}
              onClose={() => setSnackOpen(false)}
              anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
            >
              <Alert severity={snackData.severity} variant="filled" sx={{ width: '100%' }}>
                {snackData.message}
              </Alert>
            </Snackbar>
          </LocalizationProvider>
        </ThemeProvider>
      </NotificationContext.Provider>
    </ColorModeContext.Provider>
  );
}