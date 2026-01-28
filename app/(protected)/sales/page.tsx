'use client';
import { Typography, Box, Button, Paper } from '@mui/material';
import AddIcon from '@mui/icons-material/Add';

export default function SalesPage() {
    return (
        <Box>
            <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 3 }}>
                <Typography variant="h4">Sales</Typography>
                <Button variant="contained" startIcon={<AddIcon />}>
                    New Sale
                </Button>
            </Box>

            <Paper sx={{ p: 4, textAlign: 'center' }}>
                <Typography color="textSecondary">
                    Sales management module coming soon.
                </Typography>
            </Paper>
        </Box>
    );
}
