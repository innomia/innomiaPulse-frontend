'use client';

import { useState } from 'react';
import { Box, Button, Menu, MenuItem, Stack, IconButton, Tooltip } from '@mui/material';
import { DatePicker } from '@mui/x-date-pickers/DatePicker'; // Requires LocalizationProvider in parent
import FileUploadIcon from '@mui/icons-material/FileUpload';
import FileDownloadIcon from '@mui/icons-material/FileDownload';
import DescriptionIcon from '@mui/icons-material/Description'; // Icon for Excel/Word/PDF generic
import PictureAsPdfIcon from '@mui/icons-material/PictureAsPdf';
import TableViewIcon from '@mui/icons-material/TableView'; // Excel
import ArticleIcon from '@mui/icons-material/Article'; // Word

interface SalesToolbarProps {
    startDate: Date | null;
    endDate: Date | null;
    onStartDateChange: (date: Date | null) => void;
    onEndDateChange: (date: Date | null) => void;
    onImport: (file: File) => void;
    onExportExcel: () => void;
    onExportPdf: () => void;
    onExportWord: () => void;
}

export default function SalesToolbar({
    startDate,
    endDate,
    onStartDateChange,
    onEndDateChange,
    onImport,
    onExportExcel,
    onExportPdf,
    onExportWord
}: SalesToolbarProps) {
    const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
    const open = Boolean(anchorEl);

    const handleClick = (event: React.MouseEvent<HTMLButtonElement>) => {
        setAnchorEl(event.currentTarget);
    };

    const handleClose = () => {
        setAnchorEl(null);
    };

    const handleExport = (type: 'excel' | 'pdf' | 'word') => {
        handleClose();
        if (type === 'excel') onExportExcel();
        if (type === 'pdf') onExportPdf();
        if (type === 'word') onExportWord();
    };

    const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        if (event.target.files && event.target.files.length > 0) {
            onImport(event.target.files[0]);
            // Reset input value to allow re-uploading the same file
            event.target.value = '';
        }
    };

    return (
        <Box sx={{ display: 'flex', gap: 2, alignItems: 'center', flexWrap: 'wrap', mb: 3, p: 2, bgcolor: 'background.paper', borderRadius: 2, boxShadow: 1 }}>
            <Stack direction="row" spacing={2} sx={{ flexGrow: 1, alignItems: 'center' }}>
                <DatePicker
                    label="Start Date"
                    value={startDate}
                    onChange={onStartDateChange}
                    slotProps={{ textField: { size: 'small' } }}
                />
                <DatePicker
                    label="End Date"
                    value={endDate}
                    onChange={onEndDateChange}
                    slotProps={{ textField: { size: 'small' } }}
                />
            </Stack>

            <Box>
                <input
                    accept=".xlsx, .csv"
                    style={{ display: 'none' }}
                    id="raised-button-file"
                    type="file"
                    onChange={handleFileChange}
                />
                <label htmlFor="raised-button-file">
                    <Tooltip title="Import Excel/CSV">
                        <Button variant="outlined" component="span" startIcon={<FileUploadIcon />} sx={{ mr: 1 }}>
                            Import
                        </Button>
                    </Tooltip>
                </label>

                <Button
                    id="basic-button"
                    aria-controls={open ? 'basic-menu' : undefined}
                    aria-haspopup="true"
                    aria-expanded={open ? 'true' : undefined}
                    onClick={handleClick}
                    variant="contained"
                    startIcon={<FileDownloadIcon />}
                >
                    Export
                </Button>
                <Menu
                    id="basic-menu"
                    anchorEl={anchorEl}
                    open={open}
                    onClose={handleClose}
                    MenuListProps={{
                        'aria-labelledby': 'basic-button',
                    }}
                >
                    <MenuItem onClick={() => handleExport('excel')}>
                        <TableViewIcon sx={{ mr: 1, color: 'success.main' }} /> Excel (.xlsx)
                    </MenuItem>
                    <MenuItem onClick={() => handleExport('pdf')}>
                        <PictureAsPdfIcon sx={{ mr: 1, color: 'error.main' }} /> PDF
                    </MenuItem>
                    <MenuItem onClick={() => handleExport('word')}>
                        <ArticleIcon sx={{ mr: 1, color: 'primary.main' }} /> Word (.docx)
                    </MenuItem>
                </Menu>
            </Box>
        </Box>
    );
}
