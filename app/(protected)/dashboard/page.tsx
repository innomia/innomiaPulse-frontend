'use client';
import { Typography, Paper, Grid } from '@mui/material';
import StatCard from '@/components/StatCard';
import AttachMoneyIcon from '@mui/icons-material/AttachMoney';
import PersonIcon from '@mui/icons-material/Person';
import TrendingUpIcon from '@mui/icons-material/TrendingUp';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';

export default function Dashboard() {
    return (
        <main>
            <Typography variant="h4" gutterBottom sx={{ mb: 4 }}>
                Dashboard
            </Typography>

            <Grid container spacing={3}>
                <Grid size={{ xs: 12, sm: 6, md: 3 }}>
                    <StatCard
                        title="Total Sales"
                        value="$24,000"
                        icon={<AttachMoneyIcon />}
                        color="success.main"
                    />
                </Grid>
                <Grid size={{ xs: 12, sm: 6, md: 3 }}>
                    <StatCard
                        title="New Clients"
                        value="45"
                        icon={<PersonIcon />}
                        color="primary.main"
                    />
                </Grid>
                <Grid size={{ xs: 12, sm: 6, md: 3 }}>
                    <StatCard
                        title="Growth"
                        value="+12%"
                        icon={<TrendingUpIcon />}
                        color="warning.main"
                    />
                </Grid>
                <Grid size={{ xs: 12, sm: 6, md: 3 }}>
                    <StatCard
                        title="Active Subscriptions"
                        value="120"
                        icon={<CheckCircleIcon />}
                        color="info.main"
                    />
                </Grid>

                {/* Recent Activity Section */}
                <Grid size={{ xs: 12, md: 8 }}>
                    <Paper sx={{ p: 2, height: '100%', borderRadius: 2 }}>
                        <Typography variant="h6" gutterBottom>
                            Recent Sales
                        </Typography>
                        <Typography variant="body2" color="textSecondary">
                            No recent transactions.
                        </Typography>
                    </Paper>
                </Grid>

                {/* Quick Actions */}
                <Grid size={{ xs: 12, md: 4 }}>
                    <Paper sx={{ p: 2, height: '100%', borderRadius: 2 }}>
                        <Typography variant="h6" gutterBottom>
                            Quick Actions
                        </Typography>
                        {/* Placeholder for buttons */}
                    </Paper>
                </Grid>
            </Grid>
        </main>
    );
}
