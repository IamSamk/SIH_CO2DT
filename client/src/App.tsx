import React from 'react'
import { Routes, Route } from 'react-router-dom'
import { Container } from '@mui/material'
import Navbar from './components/Navbar'
import Dashboard from './pages/Dashboard'
import MapView from './pages/MapView'
import Scenarios from './pages/Scenarios'

function App() {
  return (
    <div className="App">
      <Navbar />
      <Container maxWidth="xl" sx={{ mt: 2, p: 0 }}>
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/map" element={<MapView />} />
          <Route path="/scenarios" element={<Scenarios />} />
        </Routes>
      </Container>
    </div>
  )
}

export default App