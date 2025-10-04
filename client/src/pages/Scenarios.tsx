import React, { useState } from 'react'
import { 
  Box, 
  Typography, 
  Grid, 
  Card, 
  CardContent, 
  CardActions,
  Button,
  Chip,
  Dialog,
  DialogTitle,
  DialogContent,
  TextField,
  DialogActions
} from '@mui/material'
import { Add as AddIcon, Delete as DeleteIcon } from '@mui/icons-material'

interface Scenario {
  id: string
  name: string
  description: string
  createdAt: string
  totalBaseline: number
  totalReduced: number
  reductionPercentage: number
}

const Scenarios: React.FC = () => {
  const [scenarios, setScenarios] = useState<Scenario[]>([
    {
      id: '1',
      name: 'Baseline Assessment',
      description: 'Current state with 15 households, no interventions',
      createdAt: '2024-01-15',
      totalBaseline: 2450,
      totalReduced: 2450,
      reductionPercentage: 0
    },
    {
      id: '2',
      name: 'Green Initiative Plan',
      description: 'Added 5 biofilters and 3 vertical gardens',
      createdAt: '2024-01-16',
      totalBaseline: 2450,
      totalReduced: 1960,
      reductionPercentage: 20
    }
  ])

  const [showDialog, setShowDialog] = useState(false)
  const [newScenario, setNewScenario] = useState({ name: '', description: '' })

  const handleCreateScenario = () => {
    const scenario: Scenario = {
      id: Date.now().toString(),
      name: newScenario.name,
      description: newScenario.description,
      createdAt: new Date().toISOString().split('T')[0],
      totalBaseline: 2450,
      totalReduced: 2450,
      reductionPercentage: 0
    }
    setScenarios([...scenarios, scenario])
    setNewScenario({ name: '', description: '' })
    setShowDialog(false)
  }

  const handleDeleteScenario = (id: string) => {
    setScenarios(scenarios.filter(s => s.id !== id))
  }

  return (
    <Box p={3}>
      <Box display="flex" justifyContent="space-between" alignItems="center" mb={3}>
        <Box>
          <Typography variant="h4" gutterBottom fontWeight="bold">
            Scenarios
          </Typography>
          <Typography variant="subtitle1" color="text.secondary">
            Compare different intervention strategies and their impact
          </Typography>
        </Box>
        <Button
          variant="contained"
          startIcon={<AddIcon />}
          onClick={() => setShowDialog(true)}
        >
          New Scenario
        </Button>
      </Box>

      <Grid container spacing={3}>
        {scenarios.map((scenario) => (
          <Grid item xs={12} md={6} lg={4} key={scenario.id}>
            <Card elevation={2} sx={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
              <CardContent sx={{ flexGrow: 1 }}>
                <Typography variant="h6" gutterBottom>
                  {scenario.name}
                </Typography>
                <Typography variant="body2" color="text.secondary" paragraph>
                  {scenario.description}
                </Typography>
                
                <Box mb={2}>
                  <Typography variant="caption" display="block" color="text.secondary">
                    Created: {scenario.createdAt}
                  </Typography>
                </Box>

                <Box display="flex" justifyContent="space-between" mb={2}>
                  <Typography variant="body2">
                    Baseline: <strong>{scenario.totalBaseline} kg CO₂</strong>
                  </Typography>
                  <Typography variant="body2">
                    Current: <strong>{scenario.totalReduced} kg CO₂</strong>
                  </Typography>
                </Box>

                <Chip
                  label={`${scenario.reductionPercentage}% Reduction`}
                  color={scenario.reductionPercentage > 0 ? 'success' : 'default'}
                  size="small"
                />
              </CardContent>
              
              <CardActions>
                <Button size="small" color="primary">
                  Open
                </Button>
                <Button size="small" color="secondary">
                  Edit
                </Button>
                <Button 
                  size="small" 
                  color="error"
                  onClick={() => handleDeleteScenario(scenario.id)}
                  startIcon={<DeleteIcon />}
                >
                  Delete
                </Button>
              </CardActions>
            </Card>
          </Grid>
        ))}
      </Grid>

      {/* Create Scenario Dialog */}
      <Dialog open={showDialog} onClose={() => setShowDialog(false)} maxWidth="sm" fullWidth>
        <DialogTitle>Create New Scenario</DialogTitle>
        <DialogContent>
          <TextField
            autoFocus
            margin="dense"
            label="Scenario Name"
            fullWidth
            variant="outlined"
            value={newScenario.name}
            onChange={(e) => setNewScenario({...newScenario, name: e.target.value})}
            sx={{ mb: 2 }}
          />
          <TextField
            margin="dense"
            label="Description"
            fullWidth
            multiline
            rows={3}
            variant="outlined"
            value={newScenario.description}
            onChange={(e) => setNewScenario({...newScenario, description: e.target.value})}
          />
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setShowDialog(false)}>Cancel</Button>
          <Button 
            onClick={handleCreateScenario} 
            variant="contained"
            disabled={!newScenario.name}
          >
            Create
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  )
}

export default Scenarios