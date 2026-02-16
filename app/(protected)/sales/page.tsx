'use client';

import { useState } from 'react';
import { Typography, Box, Paper, Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Chip } from '@mui/material';
import SalesToolbar from '@/components/SalesToolbar';
import ExcelJS from 'exceljs';
import { jsPDF } from 'jspdf';
import autoTable from 'jspdf-autotable';
import { Document, Packer, Paragraph, Table as DocxTable, TableRow as DocxTableRow, TableCell as DocxTableCell, WidthType, HeadingLevel } from 'docx';
import { saveAs } from 'file-saver';
import { format } from 'date-fns';

interface Sale {
    id: number;
    date: Date;
    customer: string;
    description: string;
    amount: number;
    status: 'Paid' | 'Pending';
}

const MOCK_SALES: Sale[] = [
    { id: 1, date: new Date('2025-02-10'), customer: 'Empresa ABC', description: 'Consultoría TI', amount: 1500, status: 'Paid' },
    { id: 2, date: new Date('2025-02-12'), customer: 'Juan Perez', description: 'Licencia Software', amount: 299, status: 'Paid' },
    { id: 3, date: new Date('2025-02-14'), customer: 'Tech Solutions', description: 'Desarrollo Web', amount: 3500, status: 'Pending' },
    { id: 4, date: new Date('2025-02-15'), customer: 'Maria García', description: 'Soporte Mensual', amount: 150, status: 'Paid' },
    { id: 5, date: new Date('2025-02-16'), customer: 'Innovaciones SA', description: 'Diseño UX/UI', amount: 2100, status: 'Pending' },
    { id: 6, date: new Date('2025-02-18'), customer: 'Pedro Rodriguez', description: 'Reparación Hardware', amount: 85, status: 'Paid' },
    { id: 7, date: new Date('2025-02-20'), customer: 'Global Corp', description: 'Auditoría Seguridad', amount: 5000, status: 'Pending' },
    { id: 8, date: new Date('2025-02-22'), customer: 'Ana Martinez', description: 'Capacitación Personal', amount: 600, status: 'Paid' },
    { id: 9, date: new Date('2025-02-25'), customer: 'StartUp One', description: 'Setup Servidores', amount: 1200, status: 'Paid' },
    { id: 10, date: new Date('2025-02-28'), customer: 'Consultores Asoc.', description: 'Mantenimiento Anual', amount: 4500, status: 'Pending' },
];

export default function SalesPage() {
    const [sales, setSales] = useState<Sale[]>(MOCK_SALES);
    const [startDate, setStartDate] = useState<Date | null>(null);
    const [endDate, setEndDate] = useState<Date | null>(null);

    const filteredSales = sales.filter((sale) => {
        if (!startDate && !endDate) return true;
        const saleDate = new Date(sale.date);
        if (startDate && saleDate < startDate) return false;
        if (endDate && saleDate > endDate) return false;
        return true;
    });

    const handleImport = async (file: File) => {
        const reader = new FileReader();
        reader.onload = async (e) => {
            const buffer = e.target?.result as ArrayBuffer;
            if (buffer) {
                const workbook = new ExcelJS.Workbook();
                await workbook.xlsx.load(buffer);
                const worksheet = workbook.worksheets[0];
                const newSales: Sale[] = [];

                worksheet.eachRow((row, rowNumber) => {
                    if (rowNumber === 1) return; // Skip header

                    // ExcelJS values are 1-indexed. columns are A=1, B=2, etc.
                    const dateVal = row.getCell(1).value;
                    const customerVal = row.getCell(2).value;
                    const descVal = row.getCell(3).value;
                    const amountVal = row.getCell(4).value;
                    const statusVal = row.getCell(5).value;

                    newSales.push({
                        id: Date.now() + rowNumber,
                        date: dateVal ? new Date(dateVal as string) : new Date(),
                        customer: String(customerVal || 'Unknown'),
                        description: String(descVal || 'Imported Sale'),
                        amount: Number(amountVal) || 0,
                        status: (String(statusVal) === 'Paid' ? 'Paid' : 'Pending'),
                    });
                });

                setSales(prev => [...prev, ...newSales]);
            }
        };
        reader.readAsArrayBuffer(file);
    };

    const handleExportExcel = async () => {
        const workbook = new ExcelJS.Workbook();
        const worksheet = workbook.addWorksheet('Sales');

        worksheet.columns = [
            { header: 'Date', key: 'date', width: 15 },
            { header: 'Customer', key: 'customer', width: 25 },
            { header: 'Description', key: 'description', width: 30 },
            { header: 'Amount', key: 'amount', width: 15 },
            { header: 'Status', key: 'status', width: 15 },
        ];

        filteredSales.forEach(sale => {
            worksheet.addRow({
                date: format(sale.date, 'yyyy-MM-dd'),
                customer: sale.customer,
                description: sale.description,
                amount: sale.amount,
                status: sale.status
            });
        });

        const buffer = await workbook.xlsx.writeBuffer();
        const blob = new Blob([buffer], { type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet' });
        saveAs(blob, 'Sales_Report.xlsx');
    };

    const handleExportPdf = () => {
        const doc = new jsPDF();
        doc.text("Sales Report", 14, 22);

        const tableData = filteredSales.map(row => [
            format(row.date, 'yyyy-MM-dd'),
            row.customer,
            row.description,
            `$${row.amount.toFixed(2)}`,
            row.status
        ]);

        autoTable(doc, {
            head: [['Date', 'Customer', 'Description', 'Amount', 'Status']],
            body: tableData,
            startY: 30,
        });

        doc.save("Sales_Report.pdf");
    };

    const handleExportWord = () => {
        const tableRows = [
            new DocxTableRow({
                children: [
                    new DocxTableCell({ children: [new Paragraph("Date")] }),
                    new DocxTableCell({ children: [new Paragraph("Customer")] }),
                    new DocxTableCell({ children: [new Paragraph("Description")] }),
                    new DocxTableCell({ children: [new Paragraph("Amount")] }),
                    new DocxTableCell({ children: [new Paragraph("Status")] }),
                ],
            }),
            ...filteredSales.map(sale =>
                new DocxTableRow({
                    children: [
                        new DocxTableCell({ children: [new Paragraph(format(sale.date, 'yyyy-MM-dd'))] }),
                        new DocxTableCell({ children: [new Paragraph(sale.customer)] }),
                        new DocxTableCell({ children: [new Paragraph(sale.description)] }),
                        new DocxTableCell({ children: [new Paragraph(`$${sale.amount.toFixed(2)}`)] }),
                        new DocxTableCell({ children: [new Paragraph(sale.status)] }),
                    ],
                })
            )
        ];

        const doc = new Document({
            sections: [{
                children: [
                    new Paragraph({
                        text: "Sales Report",
                        heading: HeadingLevel.HEADING_1,
                    }),
                    new Paragraph({ text: `Generated on: ${new Date().toLocaleDateString()}` }),
                    new Paragraph({ text: "" }), // Spacer
                    new DocxTable({
                        rows: tableRows,
                        width: {
                            size: 100,
                            type: WidthType.PERCENTAGE,
                        },
                    }),
                ],
            }],
        });

        Packer.toBlob(doc).then(blob => {
            saveAs(blob, "Sales_Report.docx");
        });
    };

    return (
        <Box>
            <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
                <Typography variant="h4">Ventas</Typography>
            </Box>

            <SalesToolbar
                startDate={startDate}
                endDate={endDate}
                onStartDateChange={setStartDate}
                onEndDateChange={setEndDate}
                onImport={handleImport}
                onExportExcel={handleExportExcel}
                onExportPdf={handleExportPdf}
                onExportWord={handleExportWord}
            />

            <Paper sx={{ width: '100%', overflow: 'hidden' }}>
                <TableContainer sx={{ maxHeight: 600 }}>
                    <Table stickyHeader aria-label="sticky table">
                        <TableHead>
                            <TableRow>
                                <TableCell>Fecha</TableCell>
                                <TableCell>Cliente</TableCell>
                                <TableCell>Descripción</TableCell>
                                <TableCell>Monto</TableCell>
                                <TableCell>Estado</TableCell>
                            </TableRow>
                        </TableHead>
                        <TableBody>
                            {filteredSales.length === 0 ? (
                                <TableRow>
                                    <TableCell colSpan={5} align="center">
                                        No sales found in this period.
                                    </TableCell>
                                </TableRow>
                            ) : (
                                filteredSales.map((sale) => (
                                    <TableRow hover key={sale.id}>
                                        <TableCell>{format(sale.date, 'dd/MM/yyyy')}</TableCell>
                                        <TableCell>{sale.customer}</TableCell>
                                        <TableCell>{sale.description}</TableCell>
                                        <TableCell>${sale.amount.toFixed(2)}</TableCell>
                                        <TableCell>
                                            <Chip
                                                label={sale.status}
                                                color={sale.status === 'Paid' ? 'success' : 'warning'}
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
