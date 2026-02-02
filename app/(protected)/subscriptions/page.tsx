'use client';
import { Typography, Box, Card, CardContent, Button, Grid } from '@mui/material';

const plans = [
    { title: 'Free', price: '$0', features: ['1 User', '100 Clients', 'Basic Support'] },
    { title: 'Pro', price: '$29', features: ['5 Users', 'Unlimited Clients', 'Priority Support'] },
    { title: 'Enterprise', price: 'Custom', features: ['Unlimited Users', 'API Access', '24/7 Support'] },
];

export default function SubscriptionsPage() {
    return (
        <Box>
            <Typography variant="h4" gutterBottom sx={{ mb: 4 }}>
                Subscriptions
            </Typography>

            <Grid container spacing={4}>
                {plans.map((plan) => (
                    <Grid key={plan.title} size={{ xs: 12, sm: 6, md: 4 }}>
                        <Card>
                            <CardContent sx={{ textAlign: 'center' }}>
                                <Typography variant="h5" component="div" gutterBottom>
                                    {plan.title}
                                </Typography>
                                <Typography variant="h3" color="primary" gutterBottom>
                                    {plan.price}
                                </Typography>
                                <Box sx={{ mb: 2 }}>
                                    {plan.features.map((feature) => (
                                        <Typography key={feature} variant="body2" color="textSecondary" sx={{ mb: 1 }}>
                                            {feature}
                                        </Typography>
                                    ))}
                                </Box>
                                <Button variant="outlined" fullWidth>
                                    {plan.title === 'Free' ? 'Current Plan' : 'Purchase This Plan'}
                                </Button>
                            </CardContent>
                        </Card>
                    </Grid>
                ))}
            </Grid>
        </Box>
    );
}
