'use client';

import { useState, useEffect } from 'react';
import { useNotification } from '@/components/Providers';
import {
  Box,
  Typography,
  TextField,
  Button,
  Paper,
  LinearProgress,
  List,
  ListItem,
  ListItemText,
  Divider,
} from '@mui/material';

export default function PresupuestosPage() {
  const [amount, setAmount] = useState<string>('');
  const [budget, setBudget] = useState<number | null>(null);
  const [spentInput, setSpentInput] = useState<string>('');
  const [spent, setSpent] = useState<number>(0);
  const [transactions, setTransactions] = useState<Array<{ id: number; amount: number; at: string }>>([]);
  
  // Extraemos showNotification del contexto unificado
  const { showNotification } = useNotification();

  useEffect(() => {
    const storedBudget = localStorage.getItem('monthlyBudget');
    const storedSpent = localStorage.getItem('monthlySpent');
    const storedTx = localStorage.getItem('monthlyTransactions');
    
    if (storedBudget) {
      const val = parseFloat(storedBudget);
      if (!isNaN(val)) setBudget(val);
    }
    if (storedSpent) {
      const val = parseFloat(storedSpent);
      if (!isNaN(val)) setSpent(val);
    }
    if (storedTx) {
      try {
        setTransactions(JSON.parse(storedTx));
      } catch (e) {
        console.error("Error cargando transacciones", e);
      }
    }
  }, []);

  const saveBudget = (val: number | null) => {
    if (val === null) localStorage.removeItem('monthlyBudget');
    else localStorage.setItem('monthlyBudget', String(val));
    setBudget(val);
  };

  const saveSpent = (val: number) => {
    localStorage.setItem('monthlySpent', String(val));
    setSpent(val);
  };

  const handleSaveBudget = () => {
    const val = parseFloat(amount);
    if (!isNaN(val) && val >= 0) {
      saveBudget(val);
      showNotification({ 
        message: `Presupuesto guardado: $${val.toFixed(2)}`, 
        severity: 'success' 
      });
      setAmount('');
    }
  };

  const handleReset = () => {
    saveBudget(null);
    saveSpent(0);
    setTransactions([]);
    localStorage.removeItem('monthlyTransactions');
    setAmount('');
    setSpentInput('');
    showNotification({ message: 'Presupuesto reiniciado', severity: 'info' });
  };

  const handleRegisterSpent = () => {
    const val = parseFloat(spentInput);
    if (isNaN(val) || val <= 0) return;

    const newSpent = +(spent + val).toFixed(2);
    const tx = { id: Date.now(), amount: val, at: new Date().toISOString() };
    const newTx = [tx, ...transactions].slice(0, 20);

    setTransactions(newTx);
    localStorage.setItem('monthlyTransactions', JSON.stringify(newTx));
    saveSpent(newSpent);
    setSpentInput('');

    showNotification({ 
      message: `Gasto registrado: $${val.toFixed(2)}`, 
      severity: 'success' 
    });

    if (budget !== null) {
      const newRemaining = +(budget - newSpent).toFixed(2);
      if (newRemaining <= 0) {
        showNotification({ 
          message: 'El monto mensual se ha gastado completamente.', 
          severity: 'error' 
        });
      } else if ((newRemaining / budget) * 100 <= 25) {
        showNotification({ 
          message: 'Atención: el monto se está acabando.', 
          severity: 'warning' 
        });
      }
    }
  };

  const remaining = budget !== null ? +(budget - spent).toFixed(2) : null;
  const percent = budget && budget > 0 && remaining !== null ? (remaining / budget) * 100 : 0;

  const getBarColor = () => {
    if (percent <= 25) return 'error.main';
    if (percent <= 50) return 'warning.main';
    return 'success.main';
  };

  return (
    <Box sx={{ maxWidth: 800, mx: 'auto', p: 2 }}>
      <Typography variant="h4" gutterBottom sx={{ mb: 4, fontWeight: 'bold' }}>
        Gestión de Presupuesto
      </Typography>

      <Paper sx={{ p: 3, mb: 3, borderRadius: 3, boxShadow: 3 }}>
        <Typography variant="h6" gutterBottom fontWeight="bold">
          Configuración
        </Typography>
        <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
          Establece tu límite de gastos mensual.
        </Typography>

        <Box sx={{ display: 'flex', gap: 2, flexWrap: 'wrap' }}>
          <TextField
            label="Monto (USD)"
            type="number"
            size="small"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            sx={{ flexGrow: 1 }}
          />
          <Button variant="contained" onClick={handleSaveBudget} sx={{ px: 4 }}>
            Guardar
          </Button>
          <Button variant="outlined" color="error" onClick={handleReset}>
            Reiniciar
          </Button>
        </Box>
      </Paper>

      <Paper sx={{ p: 3, mb: 3, borderRadius: 3, boxShadow: 3 }}>
        <Typography variant="h6" gutterBottom fontWeight="bold">
          Estado Actual
        </Typography>

        <Box sx={{ mb: 3, display: 'flex', justifyContent: 'space-between' }}>
          <Box>
            <Typography variant="caption" color="text.secondary">PRESUPUESTO</Typography>
            <Typography variant="h6">{budget !== null ? `$${budget.toFixed(2)}` : '---'}</Typography>
          </Box>
          <Box sx={{ textAlign: 'right' }}>
            <Typography variant="caption" color="text.secondary">GASTADO</Typography>
            <Typography variant="h6" color="error.main">${spent.toFixed(2)}</Typography>
          </Box>
        </Box>

        <LinearProgress
          variant="determinate"
          value={budget ? Math.max(0, Math.min(100, percent)) : 0}
          sx={{
            height: 12,
            borderRadius: 5,
            mb: 1,
            backgroundColor: 'action.hover',
            '& .MuiLinearProgress-bar': { backgroundColor: getBarColor() },
          }}
        />
        
        <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 3 }}>
          <Typography variant="caption" fontWeight="bold">
            {budget !== null ? `${Math.max(0, percent).toFixed(0)}% restante` : ''}
          </Typography>
          <Typography variant="caption" sx={{ color: remaining !== null && remaining < 0 ? 'error.main' : 'text.primary' }}>
            {budget !== null 
              ? (remaining !== null && remaining < 0 
                  ? `Excedido por $${Math.abs(remaining).toFixed(2)}` 
                  : `Disponible: $${remaining?.toFixed(2)}`) 
              : ''}
          </Typography>
        </Box>

        <Divider sx={{ my: 2 }} />

        <Box sx={{ display: 'flex', gap: 2, mt: 2 }}>
          <TextField
            label="Nuevo gasto"
            type="number"
            size="small"
            value={spentInput}
            onChange={(e) => setSpentInput(e.target.value)}
            disabled={budget === null}
            sx={{ flexGrow: 1 }}
          />
          <Button 
            variant="contained" 
            color="secondary" 
            onClick={handleRegisterSpent} 
            disabled={budget === null || !spentInput}
          >
            Registrar
          </Button>
        </Box>
      </Paper>

      <Paper sx={{ p: 3, borderRadius: 3, boxShadow: 3 }}>
        <Typography variant="h6" gutterBottom fontWeight="bold">
          Historial
        </Typography>
        {transactions.length === 0 ? (
          <Typography variant="body2" color="text.secondary" sx={{ py: 2, textAlign: 'center' }}>
            No hay movimientos registrados.
          </Typography>
        ) : (
          <List dense>
            {transactions.map((t, index) => (
              <Box key={t.id}>
                <ListItem sx={{ py: 1 }}>
                  <ListItemText
                    primary={`Gasto de $${t.amount.toFixed(2)}`}
                    secondary={new Date(t.at).toLocaleString()}
                    primaryTypographyProps={{ fontWeight: 'medium' }}
                  />
                </ListItem>
                {index < transactions.length - 1 && <Divider component="li" />}
              </Box>
            ))}
          </List>
        )}
      </Paper>
    </Box>
  );
}