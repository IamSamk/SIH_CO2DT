import { type FC, useCallback, useMemo, useState } from 'react'
import Map, {
  Layer,
  Marker,
  NavigationControl,
  Popup,
  Source,
  type LayerProps,
  type MapMouseEvent,
  type ViewStateChangeEvent,
} from 'react-map-gl/mapbox'
import type { ViewState as MapboxViewState } from 'react-map-gl/mapbox'
import type { Feature, FeatureCollection, Point } from 'geojson'
import {
  Avatar,
  Box,
  Button,
  Chip,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  Divider,
  Fab,
  LinearProgress,
  Paper,
  Stack,
  TextField,
  Tooltip,
  Typography,
} from '@mui/material'
import {
  Add as AddIcon,
  Bolt,
  CrisisAlert,
  LocationOn,
  Radar,
  Science,
} from '@mui/icons-material'
import toast from 'react-hot-toast'

type ViewState = MapboxViewState

interface HouseholdFeature {
  id: string
  name: string
  latitude: number
  longitude: number
  co2: number
  trend: 'up' | 'down'
}

interface InterventionNode {
  id: string
  name: string
  type: 'biofilter' | 'vertical-garden' | 'solar'
  latitude: number
  longitude: number
  impact: number
}

const householdHeatLayer: LayerProps = {
  id: 'household-heat',
  type: 'heatmap',
  maxzoom: 15,
  paint: {
    'heatmap-weight': ['interpolate', ['linear'], ['get', 'co2'], 0, 0, 500, 1],
    'heatmap-intensity': ['interpolate', ['linear'], ['zoom'], 10, 1, 15, 3],
    'heatmap-radius': ['interpolate', ['linear'], ['zoom'], 10, 25, 15, 70],
    'heatmap-opacity': ['interpolate', ['linear'], ['zoom'], 11, 0.84, 15, 0],
    'heatmap-color': [
      'interpolate',
      ['linear'],
      ['heatmap-density'],
      0,
      'rgba(33,102,172,0)',
      0.2,
      'rgba(103,169,207,0.5)',
      0.4,
      'rgba(144,238,144,0.7)',
      0.7,
      'rgba(255,170,86,0.85)',
      1,
      'rgba(255,99,71,0.9)',
    ],
  },
}

const interventionCircleLayer: LayerProps = {
  id: 'intervention-circles',
  type: 'circle',
  paint: {
    'circle-color': [
      'match',
      ['get', 'type'],
      'biofilter',
      '#4dd0e1',
      'vertical-garden',
      '#81c784',
      'solar',
      '#ffd54f',
      '#f48fb1',
    ],
    'circle-radius': ['interpolate', ['linear'], ['zoom'], 10, 8, 15, 18],
    'circle-opacity': 0.85,
    'circle-stroke-width': 1.5,
    'circle-stroke-color': 'rgba(0,0,0,0.6)',
  },
}

const MapView: FC = () => {
  const token = import.meta.env.VITE_MAPBOX_TOKEN
  const [viewState, setViewState] = useState<ViewState>({
    longitude: 72.8777,
    latitude: 19.076,
    zoom: 12.4,
    bearing: 0,
    pitch: 35,
    padding: { top: 0, bottom: 0, left: 0, right: 0 },
  })
  const [householdDialogOpen, setHouseholdDialogOpen] = useState(false)
  const [selectedFeature, setSelectedFeature] = useState<Feature<Point> | null>(null)
  const [formState, setFormState] = useState({
    name: '',
    lat: '',
    lng: '',
    electricity: '',
  })

  const households = useMemo<HouseholdFeature[]>(
    () => [
      {
        id: 'HH-01',
        name: 'Seawoods Greens Collective',
        latitude: 19.0305,
        longitude: 73.0199,
        co2: 420,
        trend: 'down',
      },
      {
        id: 'HH-02',
        name: 'Millennium Towers',
        latitude: 19.109,
        longitude: 72.873,
        co2: 375,
        trend: 'up',
      },
      {
        id: 'HH-03',
        name: 'Kalina Smart Homes',
        latitude: 19.081,
        longitude: 72.869,
        co2: 298,
        trend: 'down',
      },
      {
        id: 'HH-04',
        name: 'Chembur Riverside Row',
        latitude: 19.063,
        longitude: 72.904,
        co2: 455,
        trend: 'up',
      },
    ],
    [],
  )

  const interventions = useMemo<InterventionNode[]>(
    () => [
      {
        id: 'INT-001',
        name: 'Biofilter Ridge',
        type: 'biofilter',
        latitude: 19.095,
        longitude: 72.907,
        impact: 68,
      },
      {
        id: 'INT-002',
        name: 'Vertical Garden Stack',
        type: 'vertical-garden',
        latitude: 19.035,
        longitude: 72.998,
        impact: 42,
      },
      {
        id: 'INT-003',
        name: 'Solar Roof Hub',
        type: 'solar',
        latitude: 19.125,
        longitude: 72.865,
        impact: 91,
      },
    ],
    [],
  )

  const householdCollection = useMemo<FeatureCollection<Point>>(
    () => ({
      type: 'FeatureCollection',
      features: households.map((item) => ({
        type: 'Feature',
        properties: {
          id: item.id,
          name: item.name,
          co2: item.co2,
          trend: item.trend,
        },
        geometry: {
          type: 'Point',
          coordinates: [item.longitude, item.latitude],
        },
      })),
    }),
    [households],
  )

  const interventionsCollection = useMemo<FeatureCollection<Point>>(
    () => ({
      type: 'FeatureCollection',
      features: interventions.map((node) => ({
        type: 'Feature',
        properties: {
          id: node.id,
          name: node.name,
          type: node.type,
          impact: node.impact,
        },
        geometry: {
          type: 'Point',
          coordinates: [node.longitude, node.latitude],
        },
      })),
    }),
    [interventions],
  )

  const handleMapClick = (event: MapMouseEvent) => {
    const feature = event.features?.[0] as Feature<Point> | undefined
    if (feature) {
      setSelectedFeature(feature)
    } else {
      setSelectedFeature(null)
    }
  }

  const handleMapMove = useCallback(
    (event: ViewStateChangeEvent) => {
      setViewState((prev) => ({ ...prev, ...event.viewState }))
    },
    [],
  )

  const addHousehold = () => {
    if (!formState.name.trim() || !formState.lat || !formState.lng) {
      toast.error('Provide name and coordinates to create a node')
      return
    }
    toast.success('Household logged into the simulation stream')
    setHouseholdDialogOpen(false)
    setFormState({ name: '', lat: '', lng: '', electricity: '' })
  }

  if (!token) {
    return (
      <Box p={4} display="flex" flexDirection="column" gap={3} alignItems="center">
        <Typography variant="h4" fontWeight={700} textAlign="center">
          Mapbox token missing
        </Typography>
        <Typography variant="body1" sx={{ maxWidth: 560, textAlign: 'center', color: 'rgba(222,255,244,0.7)' }}>
          Add <code>VITE_MAPBOX_TOKEN</code> to your root <code>.env</code> file to unlock the geospatial sandbox. Once it's present, restart the dev server so Vite can reload the secrets.
        </Typography>
      </Box>
    )
  }

  return (
    <Stack spacing={4} px={{ xs: 2, md: 4 }} py={4}>
      <Stack direction={{ xs: 'column', md: 'row' }} justifyContent="space-between" alignItems={{ xs: 'flex-start', md: 'center' }} spacing={2}>
        <Box>
          <Typography variant="h4" fontWeight={700} gutterBottom>
            Neighborhood intervention map
          </Typography>
          <Typography variant="body1" sx={{ color: 'rgba(220,244,236,0.76)', maxWidth: 640 }}>
            Explore live emission hotspots, intervention performance, and future rollout candidates. Toggle layers or drop a new household from the floating panel.
          </Typography>
        </Box>
        <Stack direction="row" flexWrap="wrap" gap={1.5}>
          <Chip icon={<CrisisAlert />} color="success" label="Emission pulse" variant="outlined" sx={{ borderColor: 'rgba(100,255,218,0.4)' }} />
          <Chip icon={<Science />} color="info" label="Intervention grid" variant="outlined" sx={{ borderColor: 'rgba(129,212,250,0.4)' }} />
          <Chip icon={<Bolt />} color="warning" label="Energy sprint" variant="outlined" sx={{ borderColor: 'rgba(255,224,130,0.45)' }} />
        </Stack>
      </Stack>

      <Box
        display="grid"
        gridTemplateColumns={{ xs: '1fr', lg: '2.2fr 1fr' }}
        gap={3}
        alignItems="stretch"
      >
        <Box>
          <Paper
            elevation={0}
            sx={{
              position: 'relative',
              height: { xs: 480, md: 620 },
              borderRadius: 4,
              overflow: 'hidden',
              border: '1px solid rgba(102, 255, 218, 0.12)',
              background: 'rgba(4,18,26,0.75)',
            }}
          >
            <Map
              reuseMaps
              mapboxAccessToken={token}
              mapStyle="mapbox://styles/mapbox/dark-v11"
              interactiveLayerIds={[householdHeatLayer.id!, interventionCircleLayer.id!]}
              onMove={handleMapMove}
              onClick={handleMapClick}
              initialViewState={viewState}
              style={{ width: '100%', height: '100%' }}
            >
              <Source id="household-heat" type="geojson" data={householdCollection}>
                <Layer {...householdHeatLayer} />
              </Source>

              <Source id="intervention-circles" type="geojson" data={interventionsCollection}>
                <Layer {...interventionCircleLayer} />
              </Source>

              {households.map((household) => (
                <Marker key={household.id} longitude={household.longitude} latitude={household.latitude}>
                  <Tooltip title={`${household.name} • ${household.co2} kg`}>
                    <Avatar
                      sx={{
                        width: 28,
                        height: 28,
                        bgcolor: household.trend === 'down' ? 'rgba(76, 175, 80, 0.9)' : 'rgba(255, 112, 67, 0.9)',
                        border: '2px solid rgba(0,0,0,0.4)',
                      }}
                    >
                      <LocationOn fontSize="small" />
                    </Avatar>
                  </Tooltip>
                </Marker>
              ))}

              <NavigationControl position="bottom-right" showCompass={false} visualizePitch />

              {selectedFeature && selectedFeature.geometry.type === 'Point' && (
                <Popup
                  longitude={selectedFeature.geometry.coordinates[0]}
                  latitude={selectedFeature.geometry.coordinates[1]}
                  onClose={() => setSelectedFeature(null)}
                  anchor="top"
                  closeButton
                  style={{ maxWidth: 280 }}
                >
                  <Stack spacing={1}>
                    <Typography variant="subtitle1" fontWeight={600}>
                      {selectedFeature.properties?.name ?? 'Selected node'}
                    </Typography>
                    {selectedFeature.properties?.co2 && (
                      <Typography variant="body2">Emission load: {selectedFeature.properties.co2} kg CO₂</Typography>
                    )}
                    {selectedFeature.properties?.impact && (
                      <Typography variant="body2">Projected impact: {selectedFeature.properties.impact} kg</Typography>
                    )}
                    {selectedFeature.properties?.type && (
                      <Chip
                        label={selectedFeature.properties.type}
                        size="small"
                        sx={{ alignSelf: 'flex-start', textTransform: 'capitalize' }}
                      />
                    )}
                  </Stack>
                </Popup>
              )}
            </Map>

            <Fab
              color="primary"
              aria-label="add household"
              sx={{ position: 'absolute', bottom: 20, right: 20, zIndex: 2, boxShadow: '0 18px 40px rgba(0,0,0,0.35)' }}
              onClick={() => setHouseholdDialogOpen(true)}
            >
              <AddIcon />
            </Fab>
          </Paper>
        </Box>

        <Box>
          <Stack spacing={3}>
            <Paper
              elevation={0}
              sx={{
                p: 3,
                borderRadius: 4,
                background: 'rgba(3, 18, 26, 0.78)',
                border: '1px solid rgba(129, 199, 212, 0.12)',
              }}
            >
              <Stack direction="row" justifyContent="space-between" alignItems="center" mb={2}>
                <Typography variant="h6" fontWeight={600}>
                  Intervention radar
                </Typography>
                <Button size="small" variant="outlined" color="info" onClick={() => setViewState({ ...viewState, zoom: 13.6 })}>
                  Focus map
                </Button>
              </Stack>
              <Stack spacing={2}>
                {interventions.map((node) => (
                  <Box key={node.id} sx={{ p: 2, borderRadius: 3, background: 'rgba(8, 32, 36, 0.72)' }}>
                    <Stack direction="row" alignItems="center" spacing={2}>
                      <Avatar sx={{ bgcolor: 'rgba(77, 208, 225, 0.24)', color: '#4dd0e1' }}>
                        <Radar />
                      </Avatar>
                      <Box flex={1}>
                        <Typography variant="subtitle1" fontWeight={600}>
                          {node.name}
                        </Typography>
                        <Typography variant="body2" sx={{ color: 'rgba(210,238,229,0.66)' }}>
                          {node.type.replace('-', ' ')} • {node.impact} kg offset
                        </Typography>
                        <LinearProgress
                          variant="determinate"
                          value={Math.min(100, node.impact)}
                          sx={{
                            mt: 1,
                            height: 8,
                            borderRadius: 4,
                            backgroundColor: 'rgba(255,255,255,0.08)',
                            '& .MuiLinearProgress-bar': { background: 'linear-gradient(90deg,#64ffda,#a5d6a7)' },
                          }}
                        />
                      </Box>
                    </Stack>
                  </Box>
                ))}
              </Stack>
            </Paper>

            <Paper
              elevation={0}
              sx={{
                p: 3,
                borderRadius: 4,
                background: 'rgba(6, 28, 38, 0.75)',
                border: '1px solid rgba(102, 255, 218, 0.12)',
              }}
            >
              <Typography variant="h6" fontWeight={600} gutterBottom>
                Live households
              </Typography>
              <Divider sx={{ mb: 2, borderColor: 'rgba(255,255,255,0.08)' }} />
              <Stack spacing={1.6}>
                {households.map((household) => (
                  <Stack key={household.id} direction="row" justifyContent="space-between" alignItems="center">
                    <Box>
                      <Typography variant="subtitle2" fontWeight={600}>
                        {household.name}
                      </Typography>
                      <Typography variant="caption" sx={{ color: 'rgba(204, 234, 225, 0.6)' }}>
                        {household.co2} kg CO₂ · trend {household.trend === 'down' ? 'improving' : 'rising'}
                      </Typography>
                    </Box>
                    <Button size="small" variant="text" onClick={() => setSelectedFeature({
                      type: 'Feature',
                      properties: {
                        name: household.name,
                        co2: household.co2,
                      },
                      geometry: {
                        type: 'Point',
                        coordinates: [household.longitude, household.latitude],
                      },
                    })}
                    >
                      Inspect
                    </Button>
                  </Stack>
                ))}
              </Stack>
            </Paper>
          </Stack>
        </Box>
      </Box>

      <Dialog open={householdDialogOpen} onClose={() => setHouseholdDialogOpen(false)} maxWidth="sm" fullWidth>
        <DialogTitle fontWeight={700}>Log household snapshot</DialogTitle>
        <DialogContent dividers sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
          <TextField
            label="Household or cluster name"
            value={formState.name}
            onChange={(event) => setFormState((prev) => ({ ...prev, name: event.target.value }))}
            fullWidth
          />
          <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2}>
            <TextField
              label="Latitude"
              type="number"
              value={formState.lat}
              onChange={(event) => setFormState((prev) => ({ ...prev, lat: event.target.value }))}
              fullWidth
            />
            <TextField
              label="Longitude"
              type="number"
              value={formState.lng}
              onChange={(event) => setFormState((prev) => ({ ...prev, lng: event.target.value }))}
              fullWidth
            />
          </Stack>
          <TextField
            label="Monthly electricity usage (kWh)"
            type="number"
            value={formState.electricity}
            onChange={(event) => setFormState((prev) => ({ ...prev, electricity: event.target.value }))}
            fullWidth
          />
          <Typography variant="caption" sx={{ color: 'rgba(160,206,198,0.7)' }}>
            This dialog simply logs to the UI today—wire it to <code>householdsApi</code> to persist in FastAPI.
          </Typography>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setHouseholdDialogOpen(false)}>Cancel</Button>
          <Button onClick={addHousehold} variant="contained" color="success">
            Save snapshot
          </Button>
        </DialogActions>
      </Dialog>
    </Stack>
  )
}

export default MapView