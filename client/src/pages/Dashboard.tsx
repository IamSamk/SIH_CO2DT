import React from 'react'
import { 
  Grid, 
  Paper, 
  Typography, 
  Card, 
  CardContent, 
  Box,
  Chip
} from '@mui/material'
import { 
  TrendingUp, 
  Home, 
  DirectionsCar, 
  Nature 
} from '@mui/icons-material'

const Dashboard: React.FC = () => {
  // Mock data - replace with actual API calls
  const stats = {
    totalEmissions: 2450,  // kg CO2/month
    households: 15,
    avgPerHousehold: 163,
    reductionPotential: 25, // percentage
  }

  const emissionBreakdown = [
    { source: 'Electricity', amount: 1200, percentage: 49, color: '#ff9800' },
    { source: 'Transportation', amount: 800, percentage: 33, color: '#f44336' },
    { source: 'LPG/Cooking', amount: 450, percentage: 18, color: '#4caf50' },
  ]

  const StatCard = ({ title, value, unit, icon, color }: any) => (
    <Card elevation={2}>
      <CardContent>
        <Box display="flex" alignItems="center" mb={1}>
          <Box 
            p={1} 
            borderRadius={1} 
            bgcolor={`${color}.light`} 
            color={`${color}.contrastText`}
            mr={2}
          >
            {icon}
          </Box>
          <Typography variant="h6" fontWeight="bold">
            {value}
          </Typography>
          <Typography variant="body2" color="text.secondary" ml={1}>
            {unit}
          </Typography>
        </Box>
        <Typography variant="body2" color="text.secondary">
          {title}
        </Typography>
      </CardContent>
    </Card>
  )

  return (
    <Box p={3}>
      <Typography variant="h4" gutterBottom fontWeight="bold">
        Emissions Dashboard
      </Typography>
      <Typography variant="subtitle1" color="text.secondary" mb={4}>
        Overview of CO₂ emissions and reduction opportunities
      </Typography>

      {/* Stats Cards */}
      <Grid container spacing={3} mb={4}>
        <Grid item xs={12} sm={6} md={3}>
          <StatCard
            title="Total Monthly Emissions"
            value={stats.totalEmissions}
            unit="kg CO₂"
            icon={<TrendingUp />}
            color="error"
          />
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <StatCard
            title="Active Households"
            value={stats.households}
            unit="houses"
            icon={<Home />}
            color="primary"
          />
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <StatCard
            title="Average per Household"
            value={stats.avgPerHousehold}
            unit="kg CO₂"
            icon={<DirectionsCar />}
            color="warning"
          />
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <StatCard
            title="Reduction Potential"
            value={stats.reductionPotential}
            unit="%"
            icon={<Nature />}
            color="success"
          />
        </Grid>
      </Grid>

      {/* Emission Breakdown */}
      <Grid container spacing={3}>
        <Grid item xs={12} md={6}>
          <Paper elevation={2} sx={{ p: 3 }}>
            <Typography variant="h6" gutterBottom>
              Emission Sources
            </Typography>
            <Box>
              {emissionBreakdown.map((item, index) => (
                <Box key={index} mb={2}>
                  <Box display="flex" justifyContent="space-between" mb={1}>
                    <Typography variant="body1">{item.source}</Typography>
                    <Typography variant="body2" color="text.secondary">
                      {item.amount} kg CO₂ ({item.percentage}%)
                    </Typography>
                  </Box>
                  <Box
                    height={8}
                    bgcolor="grey.200"
                    borderRadius={1}
                    overflow="hidden"
                  >
                    <Box
                      height="100%"
                      width={`${item.percentage}%`}
                      bgcolor={item.color}
                      borderRadius={1}
                    />
                  </Box>
                </Box>
              ))}
            </Box>
          </Paper>
        </Grid>

        <Grid item xs={12} md={6}>
          <Paper elevation={2} sx={{ p: 3 }}>
            <Typography variant="h6" gutterBottom>
              Quick Actions
            </Typography>
            <Box display="flex" flexDirection="column" gap={2}>
              <Chip 
                label="Add New Household" 
                clickable 
                color="primary" 
                variant="outlined"
                size="medium"
              />
              <Chip 
                label="Create New Scenario" 
                clickable 
                color="secondary" 
                variant="outlined"
                size="medium"
              />
              <Chip 
                label="View Map Visualization" 
                clickable 
                color="success" 
                variant="outlined"
                size="medium"
              />
              <Chip 
                label="Export Report" 
                clickable 
                color="warning" 
                variant="outlined"
                size="medium"
              />
            </Box>
          </Paper>
        </Grid>
      </Grid>
    </Box>
  )
}

export default Dashboard