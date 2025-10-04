import React, { useState, useRef } from 'react'
import { Box, Paper, Typography, Fab, Dialog, DialogTitle, DialogContent } from '@mui/material'
import { Add as AddIcon } from '@mui/icons-material'

// Placeholder for Map component since mapbox requires installation
const MapPlaceholder: React.FC = () => {
  return (
    <Box
      height="600px"
      bgcolor="grey.100"
      display="flex"
      alignItems="center"
      justifyContent="center"
      borderRadius={1}
      border="2px dashed"
      borderColor="grey.300"
    >
      <Box textAlign="center">
        <Typography variant="h6" color="text.secondary" gutterBottom>
          Interactive Map View
        </Typography>
        <Typography variant="body2" color="text.secondary">
          Mapbox GL JS integration will display here
        </Typography>
        <Typography variant="caption" display="block" mt={2} color="text.secondary">
          Features: Multi-layer visualization, drag-and-drop interventions, emission heatmaps
        </Typography>
      </Box>
    </Box>
  )
}

const MapView: React.FC = () => {
  const [showHouseholdDialog, setShowHouseholdDialog] = useState(false)

  return (
    <Box p={3}>
      <Typography variant="h4" gutterBottom fontWeight="bold">
        Interactive Map
      </Typography>
      <Typography variant="subtitle1" color="text.secondary" mb={3}>
        Visualize emissions and plan interventions across the neighborhood
      </Typography>

      <Paper elevation={2} sx={{ position: 'relative', overflow: 'hidden' }}>
        <MapPlaceholder />
        
        {/* Floating Action Button to add households */}
        <Fab
          color="primary"
          aria-label="add household"
          sx={{ position: 'absolute', bottom: 16, right: 16 }}
          onClick={() => setShowHouseholdDialog(true)}
        >
          <AddIcon />
        </Fab>
      </Paper>

      {/* Household Input Dialog */}
      <Dialog 
        open={showHouseholdDialog} 
        onClose={() => setShowHouseholdDialog(false)}
        maxWidth="sm"
        fullWidth
      >
        <DialogTitle>Add New Household</DialogTitle>
        <DialogContent>
          <Typography variant="body2" color="text.secondary">
            Household input form will be implemented here with fields for:
            <br />• Location (latitude, longitude)
            <br />• Number of residents
            <br />• Monthly electricity usage
            <br />• LPG consumption
            <br />• Vehicle details
          </Typography>
        </DialogContent>
      </Dialog>
    </Box>
  )
}

export default MapView