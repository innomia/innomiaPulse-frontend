'use client';

import { useState, useEffect } from 'react';
import { useNotification } from '@/components/Providers';
import {
    Box,
    Typography,
    Tabs,
    Tab,
    Paper,
    TextField,
    Button,
    List,
    ListItem,
    ListItemText,
    IconButton,
    Chip,
    Grid,
    Divider,
} from '@mui/material';
import DeleteIcon from '@mui/icons-material/Delete';
import ReceiptLongIcon from '@mui/icons-material/ReceiptLong';
import MoneyOffIcon from '@mui/icons-material/MoneyOff';
import AttachMoneyIcon from '@mui/icons-material/AttachMoney';

interface Transaction {
    id: number;
    description: string;
    amount: number;
    date: string;
    type: 'bill' | 'expense' | 'income';
    dueDate?: string; // Only for bills
}

interface TabPanelProps {
    children?: React.ReactNode;
    index: number;
    value: number;
}

function CustomTabPanel(props: TabPanelProps) {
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

export default function AccountsExpensesPage() {
    const [value, setValue] = useState(0);
    const [transactions, setTransactions] = useState<Transaction[]>([]);
    const { showNotification } = useNotification();

    // Form states
    const [description, setDescription] = useState('');
    const [amount, setAmount] = useState('');
    const [date, setDate] = useState('');
    const [dueDate, setDueDate] = useState('');

    const initialTestData: Transaction[] = [
        { id: 1, description: 'Servicio de Internet', amount: 45.00, date: new Date().toISOString().split('T')[0], type: 'bill', dueDate: '2025-05-15' },
        { id: 2, description: 'Suscripción Software', amount: 29.99, date: new Date().toISOString().split('T')[0], type: 'bill', dueDate: '2025-05-20' },
        { id: 3, description: 'Almuerzo de trabajo', amount: 15.50, date: new Date().toISOString().split('T')[0], type: 'expense' },
        { id: 4, description: 'Uber a reunión', amount: 12.00, date: new Date(Date.now() - 86400000).toISOString().split('T')[0], type: 'expense' },
        { id: 5, description: 'Proyecto Website', amount: 1200.00, date: new Date(Date.now() - 172800000).toISOString().split('T')[0], type: 'income' },
        { id: 6, description: 'Mantenimiento Mensual', amount: 300.00, date: new Date().toISOString().split('T')[0], type: 'income' },
    ];

    useEffect(() => {
        const storedData = localStorage.getItem('accountsExpensesData');
        if (storedData) {
            try {
                setTransactions(JSON.parse(storedData));
            } catch (e) {
                console.error('Error loading data', e);
            }
        } else {
            setTransactions(initialTestData);
        }
    }, []);

    const saveData = (newData: Transaction[]) => {
        setTransactions(newData);
        localStorage.setItem('accountsExpensesData', JSON.stringify(newData));
    };

    const handleChange = (event: React.SyntheticEvent, newValue: number) => {
        setValue(newValue);
        resetForm();
    };

    const resetForm = () => {
        setDescription('');
        setAmount('');
        setDate('');
        setDueDate('');
    };

    const handleAddString = () => {
        if (!description || !amount) {
            showNotification({ message: 'Por favor complete todos los campos requeridos.', severity: 'warning' });
            return;
        }

        const val = parseFloat(amount);
        if (isNaN(val) || val <= 0) {
            showNotification({ message: 'El monto debe ser un número válido.', severity: 'warning' });
            return;
        }

        const type = value === 0 ? 'bill' : value === 1 ? 'expense' : 'income';

        const newTransaction: Transaction = {
            id: Date.now(),
            description,
            amount: val,
            date: date || new Date().toISOString().split('T')[0],
            type,
            dueDate: type === 'bill' ? dueDate : undefined
        };

        const newData = [newTransaction, ...transactions];
        saveData(newData);
        showNotification({ message: 'Registro agregado exitosamente.', severity: 'success' });
        resetForm();
    };

    const handleDelete = (id: number) => {
        const newData = transactions.filter(t => t.id !== id);
        saveData(newData);
        showNotification({ message: 'Registro eliminado.', severity: 'info' });
    };

    const getFilteredTransactions = (type: 'bill' | 'expense' | 'income') => {
        return transactions.filter(t => t.type === type);
    };

    const renderTransactionList = (type: 'bill' | 'expense' | 'income') => {
        const items = getFilteredTransactions(type);

        if (items.length === 0) {
            return (
                <Typography variant="body2" color="text.secondary" sx={{ textAlign: 'center', py: 4 }}>
                    No hay registros en esta sección.
                </Typography>
            );
        }

        return (
            <List>
                {items.map((item) => (
                    <Paper key={item.id} sx={{ mb: 2, p: 2, borderRadius: 2 }} elevation={1}>
                        <ListItem
                            secondaryAction={
                                <IconButton edge="end" aria-label="delete" onClick={() => handleDelete(item.id)}>
                                    <DeleteIcon />
                                </IconButton>
                            }
                            disablePadding
                        >
                            <ListItemText
                                primary={
                                    <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                        <Typography variant="subtitle1" fontWeight="bold">{item.description}</Typography>
                                        <Typography variant="subtitle1" fontWeight="bold" color={type === 'income' ? 'success.main' : 'error.main'}>
                                            {type === 'income' ? '+' : '-'}${item.amount.toFixed(2)}
                                        </Typography>
                                    </Box>
                                }
                                secondary={
                                    <Box sx={{ mt: 1 }}>
                                        <Typography variant="body2" component="span" display="block">
                                            Fecha: {item.date}
                                        </Typography>
                                        {item.dueDate && (
                                            <Chip
                                                label={`Vence: ${item.dueDate}`}
                                                size="small"
                                                color="warning"
                                                variant="outlined"
                                                sx={{ mt: 1 }}
                                            />
                                        )}
                                    </Box>
                                }
                                primaryTypographyProps={{ component: 'div' }}
                                secondaryTypographyProps={{ component: 'div' }}
                            />
                        </ListItem>
                    </Paper>
                ))}
            </List>
        );
    };

    return (
        <Box sx={{ maxWidth: 800, mx: 'auto', p: 2 }}>
            <Typography variant="h4" gutterBottom sx={{ mb: 4, fontWeight: 'bold' }}>
                Cuentas y Gastos
            </Typography>

            <Paper sx={{ mb: 3, borderRadius: 3, boxShadow: 3 }}>
                <Tabs
                    value={value}
                    onChange={handleChange}
                    variant="fullWidth"
                    indicatorColor="primary"
                    textColor="primary"
                    sx={{ borderBottom: 1, borderColor: 'divider' }}
                >
                    <Tab icon={<ReceiptLongIcon />} label="Cuentas a Pagar" />
                    <Tab icon={<MoneyOffIcon />} label="Gastos / Salidas" />
                    <Tab icon={<AttachMoneyIcon />} label="Entradas de Dinero" />
                </Tabs>

                <Box sx={{ p: 3, bgcolor: 'background.default' }}>
                    <Grid container spacing={2} alignItems="center">
                        <Grid size={{ xs: 12, sm: 4 }}>
                            <TextField
                                fullWidth
                                label="Descripción / Nombre"
                                value={description}
                                onChange={(e) => setDescription(e.target.value)}
                                size="small"
                            />
                        </Grid>
                        <Grid size={{ xs: 6, sm: 3 }}>
                            <TextField
                                fullWidth
                                label="Monto"
                                type="number"
                                value={amount}
                                onChange={(e) => setAmount(e.target.value)}
                                size="small"
                                InputProps={{ startAdornment: <Typography sx={{ mr: 1 }}>$</Typography> }}
                            />
                        </Grid>
                        <Grid size={{ xs: 6, sm: 3 }}>
                            <TextField
                                fullWidth
                                label={value === 0 ? "Fecha Límite" : "Fecha"}
                                type="date"
                                value={value === 0 ? dueDate : date}
                                onChange={(e) => value === 0 ? setDueDate(e.target.value) : setDate(e.target.value)}
                                size="small"
                                InputLabelProps={{ shrink: true }}
                            />
                        </Grid>
                        <Grid size={{ xs: 12, sm: 2 }}>
                            <Button
                                fullWidth
                                variant="contained"
                                onClick={handleAddString}
                                disabled={!description || !amount}
                            >
                                Agregar
                            </Button>
                        </Grid>
                    </Grid>
                </Box>

                <Divider />

                <CustomTabPanel value={value} index={0}>
                    <Typography variant="h6" gutterBottom color="text.secondary">Listado de Cuentas a Pagar</Typography>
                    {renderTransactionList('bill')}
                </CustomTabPanel>
                <CustomTabPanel value={value} index={1}>
                    <Typography variant="h6" gutterBottom color="text.secondary">Listado de Gastos y Salidas</Typography>
                    {renderTransactionList('expense')}
                </CustomTabPanel>
                <CustomTabPanel value={value} index={2}>
                    <Typography variant="h6" gutterBottom color="text.secondary">Listado de Entradas de Dinero</Typography>
                    {renderTransactionList('income')}
                </CustomTabPanel>
            </Paper>
        </Box>
    );
}
