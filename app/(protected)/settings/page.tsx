'use client';
import { Container, Typography, RadioGroup, FormControlLabel, Radio, Box, Paper } from '@mui/material';
import { useColorMode, Preference } from '@/components/Providers';

export default function SettingsPage() {
  const { preference, setPreference, effectiveMode } = useColorMode();

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setPreference(e.target.value as Preference);
  };

  return (
    <Container maxWidth="md" sx={{ pt: 10 }}>
      <Typography variant="h4" gutterBottom>
        Preferencias
      </Typography>

      <Paper sx={{ p: 3 }}>
        <Typography variant="h6">Tema</Typography>
        <RadioGroup value={preference} onChange={handleChange} aria-label="Tema" name="theme-preference">
          <FormControlLabel value="light" control={<Radio />} label="Claro" />
          <FormControlLabel value="dark" control={<Radio />} label="Oscuro" />
          <FormControlLabel
            value="system"
            control={<Radio />}
            label={`Sistema (actual: ${effectiveMode})`}
          />
        </RadioGroup>

        <Box sx={{ mt: 2, p: 2, borderRadius: 2, bgcolor: 'background.paper' }}>
          <Typography variant="subtitle1">Vista previa</Typography>
          <Box sx={{ mt: 1, p: 2, borderRadius: 1, bgcolor: 'background.default', color: 'text.primary' }}>
            Esta tarjeta refleja el tema efectivo de la aplicación.
          </Box>
        </Box>
      </Paper>
    </Container>
  );
}
