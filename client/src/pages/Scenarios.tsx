import { type FC, useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion, type MotionProps } from 'framer-motion'
import Grid from '@mui/material/GridLegacy'
import {
  Box,
  Typography,
  Card,
  CardContent,
  Button,
  Chip,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  Stack,
  Paper,
  Divider,
  LinearProgress,
  List,
  ListItem,
  ListItemText,
  Tooltip,
  IconButton,
} from '@mui/material'
import { alpha } from '@mui/material/styles'
import {
  Add as AddIcon,
  Delete as DeleteIcon,
  RocketLaunch,
  AutoGraph,
  AccessTime,
  Savings,
  Groups,
  Timeline,
  Science,
  Map as MapIcon,
} from '@mui/icons-material'

interface Scenario {
  id: string
  name: string
  description: string
  createdAt: string
  totalBaseline: number
  totalReduced: number
  reductionPercentage: number
  status: 'Discovery' | 'Prototype' | 'Pilot' | 'Scaling'
  tags: string[]
  durationWeeks: number
  budget: number
  adoption: number
  confidence: number
  focusArea: string
}

interface PipelineStage {
  label: string
  detail: string
  progress: number
}

interface BacklogItem {
  title: string
  detail: string
  owner: string
  status: 'Queued' | 'In validation' | 'Ready'
  eta: string
}

const fadeInSection: MotionProps = {
  initial: { opacity: 0, y: 48 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: false, amount: 0.2 },
  transition: { duration: 0.7, ease: [0.16, 1, 0.3, 1] },
}

const Scenarios: FC = () => {
  const navigate = useNavigate()
  const [scenarios, setScenarios] = useState<Scenario[]>([
    {
      id: 'baseline',
      name: 'Baseline intelligence sweep',
      description: 'Current telemetry from 24 households stitched with city emission factors to establish the reference curve.',
      createdAt: '2024-01-15',
      totalBaseline: 2450,
      totalReduced: 2450,
      reductionPercentage: 0,
      status: 'Discovery',
      tags: ['Benchmark', 'Data audit'],
      durationWeeks: 3,
      budget: 0,
      adoption: 100,
      confidence: 0.68,
      focusArea: 'Establish reference load signature',
    },
    {
      id: 'green-corridor',
      name: 'Green corridor pilot',
      description: 'Five biofilters and micro forests along the industrial stretch paired with reflective coats for last-mile cooling.',
      createdAt: '2024-02-04',
      totalBaseline: 2450,
      totalReduced: 1960,
      reductionPercentage: 20,
      status: 'Pilot',
      tags: ['Cooling', 'Air quality', 'Nature-based'],
      durationWeeks: 8,
      budget: 26,
      adoption: 42,
      confidence: 0.72,
      focusArea: 'Ambient temperature + particulates',
    },
    {
      id: 'mobility-shift',
      name: 'Mobility shift challenge',
      description: 'Community e-bike pods, staggered office shuttles, and digital passes to shrink short commutes under 4 km.',
      createdAt: '2024-02-20',
      totalBaseline: 2450,
      totalReduced: 1740,
      reductionPercentage: 29,
      status: 'Scaling',
      tags: ['Mobility', 'Behavioural'],
      durationWeeks: 12,
      budget: 34,
      adoption: 57,
      confidence: 0.76,
      focusArea: 'Transport electrification + modal shift',
    },
  ])

  const [showDialog, setShowDialog] = useState(false)
  const [newScenario, setNewScenario] = useState({
    name: '',
    description: '',
    tags: '',
    reduction: '12',
    durationWeeks: '6',
    budget: '20',
  })

  const numberFormatter = useMemo(() => new Intl.NumberFormat('en-IN'), [])

  const scenarioStats = useMemo(() => {
    if (scenarios.length === 0) {
      return { total: 0, activePilots: 0, averageReduction: 0, totalSavings: 0, topScenario: null as Scenario | null }
    }
    const totalBaseline = scenarios.reduce((sum, scenario) => sum + scenario.totalBaseline, 0)
    const totalReduced = scenarios.reduce((sum, scenario) => sum + scenario.totalReduced, 0)
    const totalSavings = totalBaseline - totalReduced
    const averageReduction = totalBaseline === 0 ? 0 : Math.round((totalSavings / totalBaseline) * 100)
    const activePilots = scenarios.filter((scenario) => scenario.reductionPercentage > 0).length
    const topScenario = scenarios.reduce((prev, current) => (current.reductionPercentage > prev.reductionPercentage ? current : prev), scenarios[0])

    return {
      total: scenarios.length,
      activePilots,
      averageReduction,
      totalSavings,
      topScenario,
    }
  }, [scenarios])

  const highlightCards = useMemo(
    () => [
      {
        title: 'Scenario library',
        value: scenarioStats.total,
        summary: 'live blueprints',
        icon: <AutoGraph fontSize="small" />,
        accent: '#64ffda',
      },
      {
        title: 'Avg. reduction',
        value: `${scenarioStats.averageReduction}%`,
        summary: 'weighted by baseline load',
        icon: <Timeline fontSize="small" />,
        accent: '#82f7ff',
      },
      {
        title: 'Avoided CO₂',
        value: `${numberFormatter.format(Math.max(scenarioStats.totalSavings, 0))} kg`,
        summary: 'if pilots execute to plan',
        icon: <Savings fontSize="small" />,
        accent: '#a5f2c4',
      },
      {
        title: 'Pilots in motion',
        value: scenarioStats.activePilots,
        summary: 'with field validation',
        icon: <Groups fontSize="small" />,
        accent: '#f3e99f',
      },
    ],
    [numberFormatter, scenarioStats.activePilots, scenarioStats.averageReduction, scenarioStats.total, scenarioStats.totalSavings],
  )

  const pipelineStages = useMemo<PipelineStage[]>(
    () => [
      {
        label: 'Baseline calibration',
        detail: 'Aligning meter feeds with climatic normals and benchmarking divergence sensitivity.',
        progress: 86,
      },
      {
        label: 'Pilot validation',
        detail: 'Biofilter efficacy logging, e-bike uptime, and comfort surveys streaming every 48 hours.',
        progress: 58,
      },
      {
        label: 'Scaling blueprint',
        detail: 'Scenario stack ready for city council review with ROI + funding narratives.',
        progress: 32,
      },
    ],
    [],
  )

  const backlog = useMemo<BacklogItem[]>(
    () => [
      {
        title: 'Cool roof microgrant cohort',
        detail: 'Subsidise reflective coatings for 18 row houses, unlock 11% HVAC drop.',
        owner: 'Urban Innovation Lab',
        status: 'In validation',
        eta: 'Week 9',
      },
      {
        title: 'Greywater heat recovery',
        detail: 'Pilot plate exchangers in dual-tower apartments to offset hot water demand.',
        owner: 'Water-Energy Taskforce',
        status: 'Queued',
        eta: 'Scope draft',
      },
      {
        title: 'Green mobility stipend',
        detail: 'Incentivise e-bike shift for 60 commuters with IoT tracking rewards.',
        owner: 'Mobility Collective',
        status: 'Ready',
        eta: 'Next sprint',
      },
    ],
    [],
  )

  const handleCreateScenario = () => {
    if (!newScenario.name.trim()) {
      return
    }

    const baseline = 2450
    const reductionPercentage = Math.min(100, Math.max(0, Number(newScenario.reduction) || 0))
    const durationWeeks = Math.max(1, Number(newScenario.durationWeeks) || 4)
    const budget = Math.max(0, Number(newScenario.budget) || 0)
    const totalReduced = Math.round(baseline * (1 - reductionPercentage / 100))
    const tags = newScenario.tags
      .split(',')
      .map((tag) => tag.trim())
      .filter(Boolean)

    const status: Scenario['status'] = reductionPercentage >= 30 ? 'Scaling' : reductionPercentage >= 18 ? 'Pilot' : reductionPercentage > 0 ? 'Prototype' : 'Discovery'
    const adoption = status === 'Scaling' ? 58 : status === 'Pilot' ? 42 : status === 'Prototype' ? 24 : 12
    const confidence = status === 'Scaling' ? 0.78 : status === 'Pilot' ? 0.7 : status === 'Prototype' ? 0.6 : 0.5
    const focusArea = tags[0] ? `${tags[0]} initiative` : 'Emission intensity reduction'

    const scenario: Scenario = {
      id: Date.now().toString(),
      name: newScenario.name.trim(),
      description: newScenario.description.trim() || 'Plug in live data and intervention cost curves to extend this scenario.',
      createdAt: new Date().toISOString().split('T')[0],
      totalBaseline: baseline,
      totalReduced,
      reductionPercentage,
      status,
      tags,
      durationWeeks,
      budget,
      adoption,
      confidence,
      focusArea,
    }

    setScenarios((previous) => [scenario, ...previous])
    setNewScenario({ name: '', description: '', tags: '', reduction: '12', durationWeeks: '6', budget: '20' })
    setShowDialog(false)
  }

  const handleDeleteScenario = (id: string) => {
    setScenarios((previous) => previous.filter((scenario) => scenario.id !== id))
  }

  return (
    <Box sx={{ py: 6, px: { xs: 3, md: 6 }, display: 'flex', flexDirection: 'column', gap: 8 }}>
      <motion.section {...fadeInSection}>
        <Paper
          elevation={0}
          sx={{
            borderRadius: 6,
            px: { xs: 3, md: 6 },
            py: { xs: 5, md: 6 },
            position: 'relative',
            overflow: 'hidden',
            background: 'linear-gradient(135deg, rgba(8, 52, 60, 0.86) 0%, rgba(3, 16, 30, 0.94) 100%)',
            border: '1px solid rgba(122, 255, 203, 0.16)',
          }}
        >
          <Box
            sx={{
              position: 'absolute',
              inset: 0,
              background:
                'radial-gradient(circle at 8% -10%, rgba(122, 255, 203, 0.28), transparent 45%), radial-gradient(circle at 95% 15%, rgba(130, 196, 255, 0.24), transparent 55%)',
            }}
          />
          <Stack spacing={4} position="relative">
            <Stack spacing={2} maxWidth={720}>
              <Chip
                icon={<Timeline />}
                label="Scenario lab • Digital twin experiments"
                sx={{
                  alignSelf: 'flex-start',
                  backgroundColor: 'rgba(255,255,255,0.08)',
                  color: 'rgba(226,255,243,0.92)',
                  borderRadius: 3,
                  px: 2,
                }}
              />
              <Typography variant="h3" fontWeight={700} sx={{ color: '#f1fffb', lineHeight: 1.1 }}>
                Compose, compare, and promote interventions with cinematic clarity
              </Typography>
              <Typography variant="h6" sx={{ color: 'rgba(217, 243, 235, 0.78)' }}>
                This workspace orchestrates the what-if playbook for your neighbourhood. Stitch live telemetry, cost curves, and citizen sentiment into scenario cards ready for executive buy-in.
              </Typography>
              <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2}>
                <Button variant="contained" color="success" startIcon={<AddIcon />} sx={{ borderRadius: 3, py: 1.4 }} onClick={() => setShowDialog(true)}>
                  Build a scenario
                </Button>
                <Button
                  variant="outlined"
                  color="inherit"
                  startIcon={<MapIcon />}
                  sx={{ borderRadius: 3, py: 1.4, borderColor: 'rgba(255,255,255,0.35)' }}
                  onClick={() => navigate('/map')}
                >
                  Jump to the geospatial sandbox
                </Button>
              </Stack>
            </Stack>

            {scenarioStats.topScenario && (
              <Paper
                elevation={0}
                sx={{
                  alignSelf: 'flex-start',
                  px: 3,
                  py: 2.5,
                  borderRadius: 4,
                  background: 'rgba(4, 28, 36, 0.68)',
                  border: '1px solid rgba(130, 234, 215, 0.16)',
                  backdropFilter: 'blur(16px)',
                  maxWidth: 420,
                }}
              >
                <Stack spacing={1.5}>
                  <Typography variant="overline" sx={{ letterSpacing: 1.2, color: 'rgba(197, 239, 226, 0.75)' }}>
                    Top performer
                  </Typography>
                  <Typography variant="h6" sx={{ color: '#e6fff8' }}>
                    {scenarioStats.topScenario.name}
                  </Typography>
                  <Typography variant="body2" sx={{ color: 'rgba(207, 238, 228, 0.7)' }}>
                    {scenarioStats.topScenario.focusArea}
                  </Typography>
                  <Stack direction="row" spacing={1}>
                    <Chip
                      label={`${scenarioStats.topScenario.reductionPercentage}% projected drop`}
                      size="small"
                      sx={{
                        borderRadius: 2,
                        border: '1px solid rgba(122,255,203,0.32)',
                        backgroundColor: 'rgba(122,255,203,0.12)',
                        color: 'rgba(122,255,203,0.92)',
                      }}
                    />
                    <Chip
                      label={`${scenarioStats.topScenario.adoption}% adoption`}
                      size="small"
                      sx={{
                        borderRadius: 2,
                        border: '1px solid rgba(197,237,250,0.32)',
                        backgroundColor: 'rgba(197,237,250,0.12)',
                        color: 'rgba(197,237,250,0.9)',
                      }}
                    />
                  </Stack>
                </Stack>
              </Paper>
            )}
          </Stack>
        </Paper>
      </motion.section>

      <motion.section {...fadeInSection}>
        <Grid container spacing={3}>
          {highlightCards.map((card) => (
            <Grid key={card.title} xs={12} sm={6} md={3}>
              <Paper
                elevation={0}
                sx={{
                  position: 'relative',
                  p: 3,
                  borderRadius: 4,
                  background: 'rgba(4, 24, 32, 0.74)',
                  border: `1px solid ${alpha(card.accent, 0.22)}`,
                  boxShadow: `0 24px 60px -22px ${alpha('#000000', 0.68)}`,
                  overflow: 'hidden',
                  backdropFilter: 'blur(18px)',
                  '&::before': {
                    content: '""',
                    position: 'absolute',
                    inset: 0,
                    background: `linear-gradient(140deg, ${alpha(card.accent, 0.18)} 0%, rgba(3, 16, 26, 0.86) 60%, rgba(2, 10, 20, 0.95) 100%)`,
                    zIndex: 0,
                  },
                }}
              >
                <Stack spacing={1.5} position="relative" zIndex={1}>
                  <Chip
                    icon={card.icon}
                    label={card.title}
                    size="small"
                    sx={{
                      alignSelf: 'flex-start',
                      borderRadius: 2,
                      border: `1px solid ${alpha(card.accent, 0.4)}`,
                      backgroundColor: alpha(card.accent, 0.12),
                      color: alpha(card.accent, 0.95),
                    }}
                  />
                  <Typography variant="h4" fontWeight={700} sx={{ color: '#f4fff8' }}>
                    {card.value}
                  </Typography>
                  <Typography variant="body2" sx={{ color: 'rgba(210, 237, 229, 0.72)' }}>
                    {card.summary}
                  </Typography>
                </Stack>
              </Paper>
            </Grid>
          ))}
        </Grid>
      </motion.section>

      <motion.section {...fadeInSection}>
        <Stack spacing={3}>
          <Stack direction={{ xs: 'column', md: 'row' }} justifyContent="space-between" alignItems={{ xs: 'flex-start', md: 'center' }} spacing={2}>
            <Box>
              <Typography variant="h5" fontWeight={700} sx={{ color: '#e7fff6' }}>
                Scenario library
              </Typography>
              <Typography variant="body2" sx={{ color: 'rgba(207, 238, 228, 0.72)' }}>
                Every card blends emission deltas, citizen sentiment, and rollout logistics. Tie them to live APIs via <code>services/api.ts</code>.
              </Typography>
            </Box>
            <Stack direction={{ xs: 'column', sm: 'row' }} spacing={1.5}>
              <Button variant="text" color="inherit" onClick={() => setShowDialog(true)} startIcon={<AddIcon />} sx={{ borderRadius: 3 }}>
                Add from template
              </Button>
              <Button variant="outlined" color="inherit" startIcon={<Science />} sx={{ borderRadius: 3, borderColor: 'rgba(255,255,255,0.35)' }}>
                Launch modelling notebook
              </Button>
            </Stack>
          </Stack>

          <Grid container spacing={3}>
            {scenarios.map((scenario) => {
              const accentColor =
                scenario.status === 'Scaling'
                  ? '#64ffda'
                  : scenario.status === 'Pilot'
                    ? '#82f7ff'
                    : scenario.status === 'Prototype'
                      ? '#f3e99f'
                      : '#bec8d7'
              const metadata = [
                { icon: <AccessTime fontSize="small" />, label: `${scenario.durationWeeks} wk runway` },
                { icon: <Savings fontSize="small" />, label: `₹${scenario.budget}L budget` },
                { icon: <Groups fontSize="small" />, label: `${scenario.adoption}% adoption` },
              ]

              return (
                <Grid key={scenario.id} xs={12} md={6} lg={4}>
                  <Card
                    elevation={0}
                    sx={{
                      position: 'relative',
                      height: '100%',
                      borderRadius: 5,
                      overflow: 'hidden',
                      background: 'rgba(3, 18, 28, 0.8)',
                      border: `1px solid ${alpha(accentColor, 0.22)}`,
                      boxShadow: `0 28px 70px -24px ${alpha(accentColor, 0.45)}`,
                      backdropFilter: 'blur(22px)',
                      transition: 'transform 0.35s ease, box-shadow 0.35s ease',
                      '&:hover': {
                        transform: 'translateY(-8px)',
                        boxShadow: `0 36px 82px -26px ${alpha(accentColor, 0.6)}`,
                      },
                      '&::before': {
                        content: '""',
                        position: 'absolute',
                        inset: -1,
                        background: `linear-gradient(140deg, ${alpha(accentColor, 0.22)} 0%, rgba(3, 15, 25, 0.85) 60%, rgba(1, 8, 18, 0.94) 100%)`,
                        zIndex: 0,
                      },
                      '&::after': {
                        content: '""',
                        position: 'absolute',
                        width: 200,
                        height: 200,
                        borderRadius: '50%',
                        top: -90,
                        right: -70,
                        background: `radial-gradient(circle, ${alpha(accentColor, 0.28)} 0%, transparent 65%)`,
                        filter: 'blur(1.5px)',
                        zIndex: 0,
                      },
                    }}
                  >
                    <CardContent sx={{ position: 'relative', zIndex: 1, display: 'flex', flexDirection: 'column', gap: 2 }}> 
                      <Stack direction="row" justifyContent="space-between" alignItems="flex-start">
                        <Stack spacing={1} pr={1}>
                          <Chip
                            size="small"
                            label={scenario.status}
                            sx={{
                              alignSelf: 'flex-start',
                              borderRadius: 2,
                              border: `1px solid ${alpha(accentColor, 0.4)}`,
                              backgroundColor: alpha(accentColor, 0.12),
                              color: alpha(accentColor, 0.95),
                            }}
                          />
                          <Typography variant="h5" fontWeight={600} sx={{ color: '#f4fff9' }}>
                            {scenario.name}
                          </Typography>
                          <Typography variant="body2" sx={{ color: 'rgba(210, 236, 227, 0.75)' }}>
                            {scenario.description}
                          </Typography>
                        </Stack>
                        <Tooltip title="Remove scenario">
                          <IconButton
                            size="small"
                            sx={{
                              color: 'rgba(255,255,255,0.6)',
                              backgroundColor: 'rgba(255,255,255,0.06)',
                              '&:hover': {
                                backgroundColor: 'rgba(255,255,255,0.12)',
                              },
                            }}
                            onClick={(event) => {
                              event.stopPropagation()
                              handleDeleteScenario(scenario.id)
                            }}
                          >
                            <DeleteIcon fontSize="small" />
                          </IconButton>
                        </Tooltip>
                      </Stack>

                      <Stack direction="row" spacing={1} flexWrap="wrap">
                        {scenario.tags.map((tag) => (
                          <Chip
                            key={tag}
                            label={tag}
                            size="small"
                            sx={{
                              borderRadius: 2,
                              border: '1px solid rgba(255,255,255,0.15)',
                              backgroundColor: 'rgba(255,255,255,0.08)',
                              color: 'rgba(224,255,245,0.85)',
                            }}
                          />
                        ))}
                      </Stack>

                      <Divider sx={{ borderColor: 'rgba(255,255,255,0.08)' }} />

                      <Grid container spacing={2}>
                        <Grid xs={6}>
                          <Typography variant="caption" sx={{ color: 'rgba(200, 233, 223, 0.65)' }}>
                            Baseline load
                          </Typography>
                          <Typography variant="h6" sx={{ color: '#e3fff5' }}>
                            {numberFormatter.format(scenario.totalBaseline)} kg
                          </Typography>
                        </Grid>
                        <Grid xs={6}>
                          <Typography variant="caption" sx={{ color: 'rgba(200, 233, 223, 0.65)' }}>
                            Projected post-intervention
                          </Typography>
                          <Typography variant="h6" sx={{ color: '#a5f2c4' }}>
                            {numberFormatter.format(scenario.totalReduced)} kg
                          </Typography>
                        </Grid>
                      </Grid>

                      <Stack spacing={1.5}>
                        <Box>
                          <Stack direction="row" justifyContent="space-between" alignItems="center">
                            <Typography variant="caption" sx={{ color: 'rgba(207, 237, 228, 0.72)' }}>
                              Projected reduction
                            </Typography>
                            <Typography variant="caption" sx={{ color: 'rgba(164, 251, 209, 0.85)', fontWeight: 600 }}>
                              {scenario.reductionPercentage}%
                            </Typography>
                          </Stack>
                          <LinearProgress
                            variant="determinate"
                            value={Math.min(100, scenario.reductionPercentage)}
                            sx={{
                              mt: 0.75,
                              height: 8,
                              borderRadius: 999,
                              backgroundColor: 'rgba(255,255,255,0.08)',
                              '& .MuiLinearProgress-bar': {
                                background: `linear-gradient(90deg, ${alpha(accentColor, 0.2)}, ${alpha(accentColor, 0.7)})`,
                              },
                            }}
                          />
                        </Box>
                        <Box>
                          <Stack direction="row" justifyContent="space-between" alignItems="center">
                            <Typography variant="caption" sx={{ color: 'rgba(207, 237, 228, 0.72)' }}>
                              Confidence window
                            </Typography>
                            <Typography variant="caption" sx={{ color: 'rgba(197, 237, 250, 0.85)', fontWeight: 600 }}>
                              {Math.round(scenario.confidence * 100)}%
                            </Typography>
                          </Stack>
                          <LinearProgress
                            variant="determinate"
                            value={Math.min(100, Math.round(scenario.confidence * 100))}
                            sx={{
                              mt: 0.75,
                              height: 8,
                              borderRadius: 999,
                              backgroundColor: 'rgba(255,255,255,0.08)',
                              '& .MuiLinearProgress-bar': {
                                background: 'linear-gradient(90deg, rgba(129, 212, 250, 0.25), rgba(129, 212, 250, 0.75))',
                              },
                            }}
                          />
                        </Box>
                      </Stack>

                      <Typography variant="body2" sx={{ color: 'rgba(209, 238, 228, 0.72)' }}>
                        {scenario.focusArea}
                      </Typography>

                      <Stack direction="row" spacing={1} flexWrap="wrap">
                        {metadata.map((item) => (
                          <Chip
                            key={item.label}
                            icon={item.icon}
                            label={item.label}
                            size="small"
                            sx={{
                              borderRadius: 2,
                              border: '1px solid rgba(255,255,255,0.18)',
                              backgroundColor: 'rgba(255,255,255,0.08)',
                              color: 'rgba(224,255,245,0.9)',
                              '& .MuiChip-icon': { color: 'rgba(224,255,245,0.75)' },
                            }}
                          />
                        ))}
                      </Stack>

                      <Stack direction={{ xs: 'column', sm: 'row' }} spacing={1.5} mt={1.5}>
                        <Button
                          variant="contained"
                          color="success"
                          size="small"
                          startIcon={<RocketLaunch fontSize="small" />}
                          sx={{ borderRadius: 3, px: 2.5 }}
                        >
                          Open in workspace
                        </Button>
                        <Button variant="text" color="inherit" size="small" sx={{ borderRadius: 3, px: 2 }} startIcon={<AutoGraph fontSize="small" />}>
                          Export brief
                        </Button>
                      </Stack>

                      <Typography variant="caption" sx={{ color: 'rgba(193, 225, 219, 0.6)' }}>
                        Created {scenario.createdAt}
                      </Typography>
                    </CardContent>
                  </Card>
                </Grid>
              )
            })}
          </Grid>
        </Stack>
      </motion.section>

      <motion.section {...fadeInSection}>
        <Grid container spacing={4}>
          <Grid xs={12} md={6}>
            <Paper
              elevation={0}
              sx={{
                p: 3,
                borderRadius: 4,
                background: 'rgba(3, 20, 28, 0.78)',
                border: '1px solid rgba(129, 230, 214, 0.16)',
                backdropFilter: 'blur(16px)',
              }}
            >
              <Stack direction="row" alignItems="center" spacing={2} mb={2.5}>
                <Timeline sx={{ color: '#9ef7d8' }} />
                <Typography variant="h6" sx={{ color: '#e7fff6' }}>
                  Delivery runway
                </Typography>
              </Stack>
              <Stack spacing={3}>
                {pipelineStages.map((stage) => (
                  <Box key={stage.label}>
                    <Stack direction="row" justifyContent="space-between" alignItems="baseline">
                      <Typography variant="subtitle1" sx={{ color: '#f0fff9', fontWeight: 600 }}>
                        {stage.label}
                      </Typography>
                      <Typography variant="caption" sx={{ color: 'rgba(207, 237, 228, 0.7)' }}>
                        {stage.progress}%
                      </Typography>
                    </Stack>
                    <Typography variant="body2" sx={{ color: 'rgba(204, 236, 227, 0.7)', mb: 1 }}>
                      {stage.detail}
                    </Typography>
                    <LinearProgress
                      variant="determinate"
                      value={stage.progress}
                      sx={{
                        height: 10,
                        borderRadius: 999,
                        backgroundColor: 'rgba(255,255,255,0.08)',
                        '& .MuiLinearProgress-bar': {
                          background: 'linear-gradient(90deg, rgba(100,255,218,0.18), rgba(100,255,218,0.72))',
                        },
                      }}
                    />
                  </Box>
                ))}
              </Stack>
            </Paper>
          </Grid>

          <Grid xs={12} md={6}>
            <Paper
              elevation={0}
              sx={{
                p: 3,
                borderRadius: 4,
                background: 'rgba(4, 22, 32, 0.78)',
                border: '1px solid rgba(146, 220, 255, 0.16)',
                backdropFilter: 'blur(16px)',
                height: '100%',
              }}
            >
              <Stack direction="row" alignItems="center" spacing={2} mb={2.5}>
                <Science sx={{ color: '#a9e8ff' }} />
                <Typography variant="h6" sx={{ color: '#e7fff6' }}>
                  Experiment backlog
                </Typography>
              </Stack>
              <List disablePadding sx={{ display: 'flex', flexDirection: 'column', gap: 1.5 }}>
                {backlog.map((item) => (
                  <ListItem
                    key={item.title}
                    sx={{
                      alignItems: 'flex-start',
                      px: 0,
                      py: 1.5,
                      borderBottom: '1px solid rgba(255,255,255,0.06)',
                    }}
                  >
                    <ListItemText
                      primary={
                        <Stack direction="row" justifyContent="space-between" alignItems={{ xs: 'flex-start', sm: 'center' }} gap={1}>
                          <Typography variant="subtitle1" sx={{ color: '#ecfff9', fontWeight: 600 }}>
                            {item.title}
                          </Typography>
                          <Chip
                            label={item.status}
                            size="small"
                            sx={{
                              borderRadius: 2,
                              border: '1px solid rgba(255,255,255,0.18)',
                              backgroundColor: 'rgba(255,255,255,0.08)',
                              color: 'rgba(224,255,245,0.85)',
                            }}
                          />
                        </Stack>
                      }
                      secondary={
                        <Box>
                          <Typography variant="body2" sx={{ color: 'rgba(207, 237, 228, 0.72)' }}>
                            {item.detail}
                          </Typography>
                          <Stack direction="row" spacing={2} mt={1}>
                            <Typography variant="caption" sx={{ color: 'rgba(197, 233, 224, 0.6)' }}>
                              Owner: {item.owner}
                            </Typography>
                            <Typography variant="caption" sx={{ color: 'rgba(197, 233, 224, 0.6)' }}>
                              ETA: {item.eta}
                            </Typography>
                          </Stack>
                        </Box>
                      }
                    />
                  </ListItem>
                ))}
              </List>
              <Divider sx={{ my: 2, borderColor: 'rgba(255,255,255,0.08)' }} />
              <Stack direction={{ xs: 'column', sm: 'row' }} spacing={1.5}>
                <Button variant="contained" color="success" startIcon={<Science />} sx={{ borderRadius: 3 }}>
                  Spin up rapid experiment
                </Button>
                <Button variant="text" color="inherit" sx={{ borderRadius: 3 }}>
                  Attach research dossier
                </Button>
              </Stack>
            </Paper>
          </Grid>
        </Grid>
      </motion.section>

      <Dialog open={showDialog} onClose={() => setShowDialog(false)} maxWidth="sm" fullWidth>
        <DialogTitle>Create a scenario blueprint</DialogTitle>
        <DialogContent sx={{ display: 'flex', flexDirection: 'column', gap: 2, pt: 1 }}>
          <TextField
            label="Scenario title"
            fullWidth
            value={newScenario.name}
            onChange={(event) => setNewScenario((prev) => ({ ...prev, name: event.target.value }))}
            autoFocus
          />
          <TextField
            label="Narrative"
            fullWidth
            multiline
            minRows={3}
            value={newScenario.description}
            onChange={(event) => setNewScenario((prev) => ({ ...prev, description: event.target.value }))}
          />
          <TextField
            label="Tags"
            helperText="Comma separated e.g. mobility, cooling, behavioural"
            fullWidth
            value={newScenario.tags}
            onChange={(event) => setNewScenario((prev) => ({ ...prev, tags: event.target.value }))}
          />
          <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2}>
            <TextField
              label="Projected reduction (%)"
              type="number"
              fullWidth
              inputProps={{ min: 0, max: 100 }}
              value={newScenario.reduction}
              onChange={(event) => setNewScenario((prev) => ({ ...prev, reduction: event.target.value }))}
            />
            <TextField
              label="Duration (weeks)"
              type="number"
              fullWidth
              inputProps={{ min: 1, max: 52 }}
              value={newScenario.durationWeeks}
              onChange={(event) => setNewScenario((prev) => ({ ...prev, durationWeeks: event.target.value }))}
            />
          </Stack>
          <TextField
            label="Budget (₹ lakh)"
            type="number"
            fullWidth
            inputProps={{ min: 0, step: 1 }}
            value={newScenario.budget}
            onChange={(event) => setNewScenario((prev) => ({ ...prev, budget: event.target.value }))}
          />
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setShowDialog(false)}>Cancel</Button>
          <Button onClick={handleCreateScenario} variant="contained" disabled={!newScenario.name.trim()}>
            Create blueprint
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  )
}

export default Scenarios