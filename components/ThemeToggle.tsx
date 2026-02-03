'use client';
import IconButton from '@mui/material/IconButton';
import LightModeIcon from '@mui/icons-material/LightMode';
import DarkModeIcon from '@mui/icons-material/DarkMode';
import { useColorMode } from '@/components/Providers';

export default function ThemeToggle() {
  const { toggleColorMode, preference, effectiveMode } = useColorMode();
  const isLight = effectiveMode === 'light';
  const title = preference === 'system' ? `Sistema (efectivo: ${effectiveMode}) - hacer toggle a ${isLight ? 'oscuro' : 'claro'}` : isLight ? 'Cambiar a tema oscuro' : 'Cambiar a tema claro';

  return (
    <IconButton
      color="inherit"
      onClick={toggleColorMode}
      title={title}
      aria-label="Toggle color scheme"
    >
      {isLight ? <DarkModeIcon /> : <LightModeIcon />}
    </IconButton>
  );
}
