'use client';
import { ThemeProvider } from '@mui/material/styles';
import CssBaseline from '@mui/material/CssBaseline';
import { ReactNode, createContext, useContext, useEffect, useMemo, useState } from 'react';
import { getTheme } from '@/theme/theme';

export type Preference = 'light' | 'dark' | 'system';
export type EffectiveMode = 'light' | 'dark';

interface ColorModeContextValue {
  setPreference: (p: Preference) => void;
  toggleColorMode: () => void; // toggles to the opposite explicit theme (not 'system')
  preference: Preference;
  effectiveMode: EffectiveMode; // the actually applied theme
}

const ColorModeContext = createContext<ColorModeContextValue>({
  setPreference: () => {},
  toggleColorMode: () => {},
  preference: 'light',
  effectiveMode: 'light',
});
export function useColorMode() {
  return useContext(ColorModeContext);
}

interface ProvidersProps {
  children: ReactNode;
}

export default function Providers({ children }: ProvidersProps) {
  const [preference, setPreference] = useState<Preference>('system');
  const [systemPrefDark, setSystemPrefDark] = useState<boolean>(false);

  // Initialize preference and system pref
  useEffect(() => {
    const stored = typeof window !== 'undefined' ? (localStorage.getItem('theme') as Preference | null) : null;
    if (stored) {
      setPreference(stored);
    } else {
      // default to system if no stored preference
      setPreference('system');
    }

    if (typeof window !== 'undefined' && window.matchMedia) {
      const m = window.matchMedia('(prefers-color-scheme: dark)');
      const handle = (e: MediaQueryListEvent | MediaQueryList) => setSystemPrefDark('matches' in e ? e.matches : (e as MediaQueryList).matches);
      setSystemPrefDark(m.matches);
      if (m.addEventListener) m.addEventListener('change', handle);
      else m.addListener(handle);
      return () => {
        if (m.removeEventListener) m.removeEventListener('change', handle as any);
        else m.removeListener(handle as any);
      };
    }
  }, []);

  // Persist preference
  useEffect(() => {
    if (typeof window !== 'undefined') localStorage.setItem('theme', preference);
  }, [preference]);

  const effectiveMode = useMemo<EffectiveMode>(() => {
    if (preference === 'system') return systemPrefDark ? 'dark' : 'light';
    return preference;
  }, [preference, systemPrefDark]);

  const setPref = (p: Preference) => setPreference(p);

  const colorMode = useMemo(
    () => ({
      setPreference: setPref,
      toggleColorMode: () => setPreference((prev) => (effectiveMode === 'light' ? 'dark' : 'light')),
      preference,
      effectiveMode,
    }),
    [preference, effectiveMode]
  );

  const theme = useMemo(() => getTheme(effectiveMode), [effectiveMode]);

  return (
    <ColorModeContext.Provider value={colorMode}>
      <ThemeProvider theme={theme}>
        <CssBaseline />
        {children}
      </ThemeProvider>
    </ColorModeContext.Provider>
  );
}
