'use client';
import { useState } from 'react';
import { Typography, Paper, Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Button, Box, Chip } from '@mui/material';
import AddIcon from '@mui/icons-material/Add';
import { Employee } from '@/types';

const MOCK_EMPLOYEES: Employee[] = [
    { id: '1', name: 'Juan Pérez', role: 'Gerente', email: 'juan.perez@example.com', phone: '555-0101', status: 'Active' },
    { id: '2', name: 'María Gonzalez', role: 'Vendedora', email: 'maria.gonzalez@example.com', phone: '555-0102', status: 'Active' },
    { id: '3', name: 'Carlos López', role: 'Contador', email: 'carlos.lopez@example.com', phone: '555-0103', status: 'Inactive' },
    { id: '4', name: 'Ana Torres', role: 'Soporte', email: 'ana.torres@example.com', phone: '555-0104', status: 'Active' },
    { id: '5', name: 'Luis Martinez', role: 'Almacén', email: 'luis.martinez@example.com', phone: '555-0105', status: 'Active' },
];

export default function EmployeesPage() {
    const [employees] = useState<Employee[]>(MOCK_EMPLOYEES);

    return (
        <Box>
            <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 3 }}>
                <Typography variant="h4">Gestión de Empleados</Typography>
                <Button variant="contained" startIcon={<AddIcon />}>
                    Nuevo Empleado
                </Button>
            </Box>

            <Paper sx={{ width: '100%', overflow: 'hidden' }}>
                <TableContainer sx={{ maxHeight: 440 }}>
                    <Table stickyHeader aria-label="sticky table">
                        <TableHead>
                            <TableRow>
                                <TableCell>Nombre</TableCell>
                                <TableCell>Cargo</TableCell>
                                <TableCell>Email</TableCell>
                                <TableCell>Teléfono</TableCell>
                                <TableCell>Estado</TableCell>
                            </TableRow>
                        </TableHead>
                        <TableBody>
                            {employees.length === 0 ? (
                                <TableRow>
                                    <TableCell colSpan={5} align="center">
                                        No hay empleados registrados.
                                    </TableCell>
                                </TableRow>
                            ) : (
                                employees.map((employee) => (
                                    <TableRow hover role="checkbox" tabIndex={-1} key={employee.id}>
                                        <TableCell>{employee.name}</TableCell>
                                        <TableCell>{employee.role}</TableCell>
                                        <TableCell>{employee.email}</TableCell>
                                        <TableCell>{employee.phone}</TableCell>
                                        <TableCell>
                                            <Chip
                                                label={employee.status === 'Active' ? 'Activo' : 'Inactivo'}
                                                color={employee.status === 'Active' ? 'success' : 'default'}
                                                size="small"
                                            />
                                        </TableCell>
                                    </TableRow>
                                ))
                            )}
                        </TableBody>
                    </Table>
                </TableContainer>
            </Paper>
        </Box>
    );
}
