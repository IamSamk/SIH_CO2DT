import { Suspense, lazy } from 'react'
import { Routes, Route } from 'react-router-dom'
import { Box, Container, Fade, Stack, CircularProgress } from '@mui/material'
import { Toaster } from 'react-hot-toast'
import Navbar from './components/Navbar'
import EnvironmentalEffects from './components/EnvironmentalEffects'
import AuroraBackground from './components/AuroraBackground'

const Dashboard = lazy(() => import('./pages/Dashboard'))
const MapView = lazy(() => import('./pages/MapView'))
const Scenarios = lazy(() => import('./pages/Scenarios'))

const PageFallback = () => (
  <Fade in timeout={400}>
    <Stack
      alignItems="center"
      justifyContent="center"
      sx={{ minHeight: '60vh', gap: 3, color: 'rgba(214,255,236,0.8)' }}
    >
      <CircularProgress color="inherit" thickness={4} size={56} />
      <Box component="span" sx={{ fontWeight: 600, letterSpacing: 1 }}>Syncing live data…</Box>
    </Stack>
  </Fade>
)

function App() {
  return (
    <div className="App">
      <AuroraBackground />
      <EnvironmentalEffects />
      <Navbar />
      <Box component="main" sx={{ position: 'relative', zIndex: 2 }}>
        <Container maxWidth={false} disableGutters sx={{ px: { xs: 2, md: 6 }, pb: 8 }}>
          <Suspense fallback={<PageFallback />}>
            <Routes>
              <Route path="/" element={<Dashboard />} />
              <Route path="/map" element={<MapView />} />
              <Route path="/scenarios" element={<Scenarios />} />
            </Routes>
          </Suspense>
        </Container>
      </Box>
      <Toaster position="bottom-right" toastOptions={{ style: { background: '#102c24', color: '#f5fffb' } }} />
    </div>
  )
}

export default App