import { type FC, type ReactNode, useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion, type MotionProps } from 'framer-motion'
import Grid from '@mui/material/GridLegacy'
import { alpha, useTheme } from '@mui/material/styles'
import {
  Avatar,
  Badge,
  Box,
  Button,
  Card,
  CardContent,
  Chip,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  Divider,
  LinearProgress,
  List,
  ListItem,
  ListItemIcon,
  ListItemText,
  Paper,
  Stack,
  TextField,
  Tooltip,
  Typography,
} from '@mui/material'
import {
  DirectionsCar,
  ElectricBolt,
  EnergySavingsLeaf,
  Explore,
  Forest,
  Home,
  Insights,
  Map as MapIcon,
  Nature,
  Science,
  TrendingUp,
  WaterDrop,
} from '@mui/icons-material'
import { Pie, PieChart, ResponsiveContainer, Cell, Tooltip as RechartsTooltip } from 'recharts'
import toast from 'react-hot-toast'

interface StatCardProps {
  title: string
  value: number | string
  unit?: string
  icon: ReactNode
  color: 'primary' | 'warning' | 'success' | 'info' | 'error'
  caption?: string
  trendLabel?: string
  trendTone?: 'up' | 'down'
}

interface EmissionLabelProps {
  name?: string | number
  percent?: number
  payload?: {
    source?: string
    percentage?: number
  }
}

type DialogType = 'household' | 'scenario' | 'intervention' | null

const fadeInSection: MotionProps = {
  initial: { opacity: 0, y: 48 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: false, amount: 0.2 },
  transition: { duration: 0.7, ease: [0.16, 1, 0.3, 1] },
}

const StatCard = ({ title, value, unit, icon, color, caption, trendLabel, trendTone = 'up' }: StatCardProps) => {
  const theme = useTheme()
  const accent = theme.palette[color].main
  const accentSoft = alpha(accent, 0.2)
  const accentBorder = alpha(accent, 0.32)
  const accentGlow = alpha(accent, 0.12)
  const chipPalette = trendTone === 'down' ? theme.palette.error : theme.palette.success

  return (
    <Card
      elevation={0}
      sx={{
        position: 'relative',
        borderRadius: 5,
        overflow: 'hidden',
        backdropFilter: 'blur(22px)',
        background: 'rgba(3, 18, 30, 0.82)',
        border: `1px solid ${accentBorder}`,
        boxShadow: `0 26px 60px -18px ${alpha('#000000', 0.65)}`,
        transition: 'transform 0.35s ease, border 0.35s ease, box-shadow 0.35s ease',
        '&:hover': {
          transform: 'translateY(-6px)',
          border: `1px solid ${alpha(accent, 0.55)}`,
          boxShadow: `0 32px 70px -18px ${alpha(accent, 0.45)}`,
        },
        '&::before': {
          content: '""',
          position: 'absolute',
          inset: -1,
          background: `linear-gradient(140deg, ${alpha(accent, 0.22)} 0%, rgba(5, 16, 28, 0.85) 55%, rgba(2, 10, 20, 0.92) 100%)`,
          zIndex: 0,
        },
        '&::after': {
          content: '""',
          position: 'absolute',
          width: 180,
          height: 180,
          borderRadius: '50%',
          top: -80,
          right: -60,
          background: `radial-gradient(circle, ${alpha(accent, 0.28)} 0%, transparent 65%)`,
          filter: 'blur(2px)',
          zIndex: 0,
        },
      }}
    >
      <CardContent sx={{ position: 'relative', zIndex: 1, p: 3, display: 'flex', flexDirection: 'column', gap: 2 }}>
        <Stack direction="row" justifyContent="space-between" alignItems="flex-start" spacing={2}>
          <Box>
            <Typography variant="overline" sx={{ color: alpha('#e6fff4', 0.72), letterSpacing: 1.3 }}>
              {title}
            </Typography>
            <Stack direction="row" spacing={1} alignItems="baseline">
              <Typography variant="h3" fontWeight={700} sx={{ color: '#f5fffa' }}>
                {value}
              </Typography>
              {unit && (
                <Typography variant="subtitle1" sx={{ color: 'rgba(224, 255, 238, 0.7)', fontWeight: 500 }}>
                  {unit}
                </Typography>
              )}
            </Stack>
            {caption && (
              <Typography variant="body2" sx={{ mt: 0.5, color: 'rgba(210, 240, 228, 0.7)' }}>
                {caption}
              </Typography>
            )}
          </Box>
          <Avatar
            sx={{
              width: 56,
              height: 56,
              backgroundColor: accentSoft,
              color: accent,
              border: `2px solid ${alpha(accent, 0.32)}`,
              boxShadow: `0 14px 32px ${alpha(accent, 0.28)}`,
            }}
          >
            {icon}
          </Avatar>
        </Stack>
        {trendLabel && (
          <Chip
            label={trendLabel}
            size="small"
            sx={{
              alignSelf: 'flex-start',
              borderRadius: 2,
              px: 1,
              color: alpha(chipPalette.main, 0.92),
              border: `1px solid ${alpha(chipPalette.main, 0.42)}`,
              backgroundColor: alpha(chipPalette.main, 0.12),
              backdropFilter: 'blur(12px)',
            }}
          />
        )}
        <Box
          sx={{
            mt: 'auto',
            height: 4,
            borderRadius: 999,
            background: `linear-gradient(90deg, transparent 0%, ${accentGlow} 45%, ${alpha(accent, 0.75)} 100%)`,
          }}
        />
      </CardContent>
    </Card>
  )
}

const Dashboard: FC = () => {
  const navigate = useNavigate()
  const [activeDialog, setActiveDialog] = useState<DialogType>(null)
  const [formState, setFormState] = useState({
    name: '',
    detail: '',
    value: '',
  })

  const heroMetrics = useMemo(
    () => ({
      totalEmissions: 2450,
      households: 24,
      avgPerHousehold: 102,
      reductionPotential: 32,
    }),
    [],
  )

  const statCardData = useMemo(
    () => [
      {
        title: 'Total emissions',
        value: heroMetrics.totalEmissions,
        unit: 'kg CO₂e',
        icon: <TrendingUp />,
        color: 'error' as const,
        caption: 'Across monitored cluster • last 30 days',
        trendLabel: '-6.2% vs previous cycle',
        trendTone: 'down' as const,
      },
      {
        title: 'Active households',
        value: heroMetrics.households,
        unit: 'homes',
        icon: <Home />,
        color: 'primary' as const,
        caption: 'Opted-in to telemetry uploads',
        trendLabel: '+5 onboarded this week',
        trendTone: 'up' as const,
      },
      {
        title: 'Average per home',
        value: heroMetrics.avgPerHousehold,
        unit: 'kg CO₂e',
        icon: <DirectionsCar />,
        color: 'warning' as const,
        caption: 'Electricity + mobility blended view',
        trendLabel: '-2.1% intensity vs baseline',
        trendTone: 'down' as const,
      },
      {
        title: 'Reduction potential',
        value: heroMetrics.reductionPotential,
        unit: '% runway',
        icon: <Nature />,
        color: 'success' as const,
        caption: 'Based on approved interventions',
        trendLabel: '+8 pts after latest pilots',
        trendTone: 'up' as const,
      },
    ],
    [heroMetrics],
  )

  const emissionBreakdown = useMemo(
    () => [
      { source: 'Electricity', amount: 1180, percentage: 48, color: '#64ffda' },
      { source: 'Transportation', amount: 780, percentage: 31, color: '#ffab91' },
      { source: 'Cooking', amount: 340, percentage: 14, color: '#a5d6a7' },
      { source: 'Waste', amount: 150, percentage: 7, color: '#b39ddb' },
    ],
    [],
  )

  const insightCards = useMemo(
    () => [
      {
        title: 'High-impact Hour',
        description: '7–8 PM sees the highest spike in household energy usage. Nudging residents towards staggered appliance usage can flatten the curve.',
        icon: <ElectricBolt fontSize="small" />,
      },
      {
        title: 'Mobility Opportunity',
        description: '40% of daily commutes are under 4km. Introducing shared e-bikes can immediately cut 120 kg CO₂ each week.',
        icon: <DirectionsCar fontSize="small" />,
      },
      {
        title: 'Water-Energy Nexus',
        description: 'Greywater recycling in three apartment clusters can free up 12% of water-heating demand, saving 80 kg CO₂ monthly.',
        icon: <WaterDrop fontSize="small" />,
      },
    ],
    [],
  )

  const interventionTimeline = useMemo(
    () => [
      {
        label: 'Data Calibration',
        detail: 'Syncing live smart-meter feeds with historic emission factors for adaptive baselines.',
        progress: 85,
      },
      {
        label: 'Intervention Pilot',
        detail: 'Biofilters installed in the industrial block cutting particulate hotspots by 18%.',
        progress: 62,
      },
      {
        label: 'Neighborhood Challenge',
        detail: 'Gamified leaderboard onboarding 56 households to reduce LPG usage.',
        progress: 40,
      },
    ],
    [],
  )

  const handleOpenDialog = (type: DialogType, preset?: { name?: string; detail?: string }) => {
    setActiveDialog(type)
    setFormState({
      name: preset?.name ?? '',
      detail: preset?.detail ?? '',
      value: '',
    })
  }

  const handleSubmitDialog = () => {
    if (!formState.name.trim()) {
      toast.error('Please add a descriptive title first')
      return
    }
    const message =
      activeDialog === 'household'
        ? 'Household added to the pipeline. Metrics will refresh shortly.'
        : activeDialog === 'scenario'
          ? 'Scenario drafted! Check the scenarios space to refine interventions.'
          : 'Intervention queued for feasibility scoring.'
    toast.success(message)
    setActiveDialog(null)
  }

  return (
    <Box component="div" sx={{ py: 6, display: 'flex', flexDirection: 'column', gap: 10 }}>
      <motion.section {...fadeInSection}>
        <Paper
          elevation={0}
          sx={{
            px: { xs: 3, md: 6 },
            py: { xs: 5, md: 8 },
            borderRadius: 6,
            background:
              'linear-gradient(135deg, rgba(10, 64, 54, 0.85) 0%, rgba(2, 17, 39, 0.92) 100%)',
            border: '1px solid rgba(102, 255, 204, 0.15)',
            position: 'relative',
            overflow: 'hidden',
          }}
        >
          <Box
            sx={{
              position: 'absolute',
              inset: 0,
              background:
                'radial-gradient(circle at 0% 0%, rgba(120, 255, 214, 0.2), transparent 40%), radial-gradient(circle at 85% 10%, rgba(76, 175, 80, 0.15), transparent 45%)',
            }}
          />
          <Stack spacing={4} position="relative">
            <Stack direction={{ xs: 'column', md: 'row' }} spacing={4} alignItems="center" justifyContent="space-between">
              <Box flex={1}>
                <Chip
                  icon={<Insights />}
                  label="Digital Twin • Live Neighborhood Feed"
                  sx={{
                    backgroundColor: 'rgba(255,255,255,0.08)',
                    color: 'rgba(226,255,243,0.92)',
                    px: 2,
                    py: 0.5,
                    borderRadius: 3,
                  }}
                />
                <Typography variant="h2" fontWeight={700} sx={{ mt: 3, mb: 2, lineHeight: 1.1 }}>
                  A living, breathing snapshot of your neighborhood&apos;s CO₂ pulse
                </Typography>
                <Typography variant="h6" sx={{ color: 'rgba(222, 255, 244, 0.76)', maxWidth: 640 }}>
                  Track every watt, commute, and intervention in real time. Unlock vivid simulations and let data-guided storytelling rally the community around bold climate action.
                </Typography>
                <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2} mt={4}>
                  <Button
                    size="large"
                    variant="contained"
                    color="success"
                    startIcon={<MapIcon />}
                    onClick={() => navigate('/map')}
                    sx={{ px: 4, py: 1.5, borderRadius: 3 }}
                  >
                    Launch interactive map
                  </Button>
                  <Button
                    size="large"
                    variant="outlined"
                    color="inherit"
                    startIcon={<Explore />}
                    onClick={() => handleOpenDialog('scenario', { name: 'Downtown Cooling Plan' })}
                    sx={{ px: 4, py: 1.5, borderRadius: 3, borderColor: 'rgba(255,255,255,0.35)' }}
                  >
                    Prototype a scenario
                  </Button>
                </Stack>
              </Box>

              <Box
                sx={{
                  display: 'grid',
                  gap: 2,
                  gridTemplateColumns: 'repeat(2, minmax(120px, 1fr))',
                  background: 'rgba(5, 20, 25, 0.54)',
                  borderRadius: 4,
                  p: 3,
                  border: '1px solid rgba(111, 255, 203, 0.12)',
                  boxShadow: 'inset 0 0 30px rgba(0,0,0,0.35)',
                  minWidth: { md: 320 },
                }}
              >
                {[
                  {
                    label: 'Total Emissions',
                    value: `${heroMetrics.totalEmissions} kg`,
                    caption: 'Last 30 days',
                    color: '#64ffda',
                  },
                  {
                    label: 'Active households',
                    value: heroMetrics.households,
                    caption: '+5 week-over-week',
                    color: '#82f7a5',
                  },
                  {
                    label: 'Avg / household',
                    value: `${heroMetrics.avgPerHousehold} kg`,
                    caption: 'Target 95 kg',
                    color: '#f3e99f',
                  },
                  {
                    label: 'Reduction runway',
                    value: `${heroMetrics.reductionPotential}%`,
                    caption: 'via current pilots',
                    color: '#ffab91',
                  },
                ].map((metric) => (
                  <Box key={metric.label}>
                    <Typography variant="caption" sx={{ color: 'rgba(214, 244, 230, 0.6)' }}>
                      {metric.label}
                    </Typography>
                    <Typography variant="h5" fontWeight={700} sx={{ color: metric.color }}>
                      {metric.value}
                    </Typography>
                    <Typography variant="caption" sx={{ color: 'rgba(214, 244, 230, 0.45)' }}>
                      {metric.caption}
                    </Typography>
                  </Box>
                ))}
              </Box>
            </Stack>

            <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2} alignItems="center">
              <Badge color="success" variant="dot">
                <Typography variant="subtitle2" sx={{ color: 'rgba(219, 255, 235, 0.64)' }}>
                  Scroll down to explore personalized interventions
                </Typography>
              </Badge>
            </Stack>
          </Stack>
        </Paper>
      </motion.section>

      <motion.section {...fadeInSection}>
        <Grid container spacing={3}>
          {statCardData.map((card) => (
            <Grid key={card.title} xs={12} sm={6} md={3}>
              <StatCard {...card} />
            </Grid>
          ))}
        </Grid>
      </motion.section>

      <motion.section {...fadeInSection}>
        <Grid container spacing={4}>
          <Grid xs={12} md={7}>
            <Paper
              elevation={0}
              sx={{
                p: 3,
                borderRadius: 4,
                background: 'rgba(5, 20, 25, 0.68)',
                border: '1px solid rgba(122, 255, 202, 0.08)',
              }}
            >
              <Typography variant="h6" fontWeight={600} sx={{ mb: 2, color: '#e6fff4' }}>
                Emission sources snapshot
              </Typography>
              <ResponsiveContainer width="100%" height={320}>
                <PieChart>
                  <Pie
                    data={emissionBreakdown}
                    cx="50%"
                    cy="50%"
                    innerRadius={60}
                    outerRadius={110}
                    paddingAngle={2}
                    dataKey="amount"
                    label={(props: EmissionLabelProps) => {
                      const source = props.payload?.source ?? props.name
                      const percentage = props.payload?.percentage ?? Math.round((props.percent ?? 0) * 100)
                      return `${source} • ${percentage}%`
                    }}
                  >
                    {emissionBreakdown.map((entry, index) => (
                      <Cell key={entry.source} fill={entry.color} stroke="rgba(6,18,26,0.8)" strokeWidth={2} opacity={0.85 - index * 0.05} />
                    ))}
                  </Pie>
                  <RechartsTooltip
                    contentStyle={{
                      background: 'rgba(4, 18, 24, 0.92)',
                      borderRadius: 12,
                      border: '1px solid rgba(122,255,202,0.18)',
                    }}
                  />
                </PieChart>
              </ResponsiveContainer>
              <Divider sx={{ my: 3, borderColor: 'rgba(255,255,255,0.08)' }} />
              <Stack spacing={2}>
                {emissionBreakdown.map((entry) => (
                  <Stack key={entry.source} direction="row" justifyContent="space-between" alignItems="center">
                    <Stack direction="row" spacing={1} alignItems="center">
                      <Box sx={{ width: 12, height: 12, borderRadius: '50%', backgroundColor: entry.color }} />
                      <Typography variant="body2" sx={{ color: 'rgba(224,255,240,0.75)' }}>
                        {entry.source}
                      </Typography>
                    </Stack>
                    <Typography variant="body2" sx={{ color: 'rgba(224,255,240,0.55)' }}>
                      {entry.amount} kg CO₂
                    </Typography>
                  </Stack>
                ))}
              </Stack>
            </Paper>
          </Grid>

          <Grid xs={12} md={5}>
            <Paper
              elevation={0}
              sx={{
                p: 3,
                borderRadius: 4,
                background: 'rgba(7, 25, 33, 0.75)',
                border: '1px solid rgba(130, 234, 215, 0.12)',
                height: '100%',
              }}
            >
              <Stack spacing={2}>
                <Typography variant="h6" fontWeight={600} sx={{ color: '#e3fff6' }}>
                  Action center
                </Typography>
                <Typography variant="body2" sx={{ color: 'rgba(216, 244, 235, 0.68)' }}>
                  Trigger quick interventions or onboard households. Every action feeds directly into the digital twin.
                </Typography>
                <Stack spacing={1.5}>
                  <Button
                    variant="contained"
                    color="success"
                    startIcon={<Home />}
                    onClick={() => handleOpenDialog('household')}
                    sx={{ justifyContent: 'flex-start', borderRadius: 3, py: 1.4 }}
                  >
                    Add a household snapshot
                  </Button>
                  <Button
                    variant="contained"
                    color="info"
                    startIcon={<Science />}
                    onClick={() => handleOpenDialog('scenario')}
                    sx={{ justifyContent: 'flex-start', borderRadius: 3, py: 1.4 }}
                  >
                    Draft an intervention scenario
                  </Button>
                  <Button
                    variant="outlined"
                    color="inherit"
                    startIcon={<EnergySavingsLeaf />}
                    onClick={() => handleOpenDialog('intervention')}
                    sx={{ justifyContent: 'flex-start', borderRadius: 3, py: 1.4, borderColor: 'rgba(255,255,255,0.25)' }}
                  >
                    Log a field intervention
                  </Button>
                </Stack>
                <Divider sx={{ borderColor: 'rgba(255,255,255,0.08)' }} />
                <Typography variant="caption" sx={{ color: 'rgba(216, 244, 235, 0.5)' }}>
                  Tip: Link this dashboard with IoT feeds to unlock real-time anomaly detection.
                </Typography>
              </Stack>
            </Paper>
          </Grid>
        </Grid>
      </motion.section>

      <motion.section {...fadeInSection}>
        <Grid container spacing={4}>
          <Grid xs={12} md={6}>
            <Paper
              elevation={0}
              sx={{
                p: 3,
                borderRadius: 4,
                background: 'rgba(4, 21, 32, 0.78)',
                border: '1px solid rgba(133, 215, 255, 0.12)',
              }}
            >
              <Stack direction="row" spacing={2} alignItems="center" mb={3}>
                <Avatar sx={{ bgcolor: 'rgba(100, 255, 218, 0.18)', color: '#64ffda' }}>
                  <Insights />
                </Avatar>
                <Box>
                  <Typography variant="h6" fontWeight={600} sx={{ color: '#e5fff7' }}>
                    Story-worthy insights
                  </Typography>
                  <Typography variant="body2" sx={{ color: 'rgba(210, 238, 229, 0.65)' }}>
                    Arm field teams with narratives that unlock immediate community buy-in.
                  </Typography>
                </Box>
              </Stack>
              <List dense disablePadding>
                {insightCards.map((insight) => (
                  <ListItem key={insight.title} sx={{ py: 1.5, borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
                    <ListItemIcon sx={{ color: '#82f7a5' }}>{insight.icon}</ListItemIcon>
                    <ListItemText
                      primary={insight.title}
                      secondary={insight.description}
                      primaryTypographyProps={{ sx: { color: '#ecfff6', fontWeight: 600 } }}
                      secondaryTypographyProps={{ sx: { color: 'rgba(210,238,229,0.6)' } }}
                    />
                  </ListItem>
                ))}
              </List>
            </Paper>
          </Grid>

          <Grid xs={12} md={6}>
            <Paper
              elevation={0}
              sx={{
                p: 3,
                borderRadius: 4,
                background: 'rgba(6, 28, 38, 0.72)',
                border: '1px solid rgba(115, 247, 201, 0.12)',
              }}
            >
              <Stack direction="row" spacing={2} alignItems="center" mb={3}>
                <Avatar sx={{ bgcolor: 'rgba(129, 199, 132, 0.18)', color: '#81c784' }}>
                  <Forest />
                </Avatar>
                <Box>
                  <Typography variant="h6" fontWeight={600} sx={{ color: '#e5fff7' }}>
                    Intervention runway
                  </Typography>
                  <Typography variant="body2" sx={{ color: 'rgba(210, 238, 229, 0.65)' }}>
                    Track the maturity of each stream and plan the next sprint intentionally.
                  </Typography>
                </Box>
              </Stack>
              <Stack spacing={3}>
                {interventionTimeline.map((step) => (
                  <Box key={step.label}>
                    <Stack direction="row" justifyContent="space-between" alignItems="baseline" mb={1}>
                      <Typography variant="subtitle1" sx={{ color: '#eafff7', fontWeight: 600 }}>
                        {step.label}
                      </Typography>
                      <Typography variant="body2" sx={{ color: 'rgba(210, 238, 229, 0.6)' }}>
                        {step.progress}%
                      </Typography>
                    </Stack>
                    <Typography variant="body2" sx={{ color: 'rgba(210, 238, 229, 0.6)', mb: 1 }}>
                      {step.detail}
                    </Typography>
                    <LinearProgress
                      variant="determinate"
                      value={step.progress}
                      sx={{
                        height: 10,
                        borderRadius: 5,
                        backgroundColor: 'rgba(255,255,255,0.08)',
                        '& .MuiLinearProgress-bar': { background: 'linear-gradient(90deg, #64ffda, #a5f2c4)' },
                      }}
                    />
                  </Box>
                ))}
              </Stack>
            </Paper>
          </Grid>
        </Grid>
      </motion.section>

      <motion.section {...fadeInSection}>
        <Paper
          elevation={0}
          sx={{
            p: 4,
            borderRadius: 4,
            background: 'linear-gradient(120deg, rgba(18, 74, 64, 0.78) 0%, rgba(3, 18, 32, 0.9) 100%)',
            border: '1px solid rgba(122, 255, 200, 0.1)',
          }}
        >
          <Stack direction={{ xs: 'column', md: 'row' }} spacing={4} alignItems="center">
            <Box flex={1}>
              <Typography variant="h5" fontWeight={700} sx={{ color: '#f1fff8', mb: 1.5 }}>
                Plan the next sprint with real data hooks
              </Typography>
              <Typography variant="body1" sx={{ color: 'rgba(215, 240, 230, 0.75)' }}>
                Stitch the dashboard with your FastAPI backend or simulation service. Every slider and toggle in this interface is ready to bind to live endpoints—simply wire up the services in <code>services/api.ts</code>.
              </Typography>
            </Box>
            <Divider orientation="vertical" flexItem sx={{ borderColor: 'rgba(255,255,255,0.1)', display: { xs: 'none', md: 'block' } }} />
            <Stack spacing={2} flex={1}>
              <Tooltip title="Navigate to the scenarios workspace">
                <Button
                  variant="contained"
                  color="success"
                  startIcon={<Science />}
                  onClick={() => navigate('/scenarios')}
                  sx={{ borderRadius: 3, py: 1.5 }}
                >
                  Explore scenarios workspace
                </Button>
              </Tooltip>
              <Tooltip title="Launch the geospatial sandbox">
                <Button
                  variant="outlined"
                  color="inherit"
                  startIcon={<MapIcon />}
                  onClick={() => navigate('/map')}
                  sx={{ borderRadius: 3, py: 1.5, borderColor: 'rgba(255,255,255,0.35)' }}
                >
                  Open map sandbox
                </Button>
              </Tooltip>
              <Tooltip title="Log an on-ground action">
                <Button
                  variant="text"
                  color="inherit"
                  startIcon={<EnergySavingsLeaf />}
                  onClick={() => handleOpenDialog('intervention', { detail: 'Deploy rooftop solar @ Ward 4' })}
                  sx={{ borderRadius: 3, py: 1.5, color: 'rgba(224,255,242,0.9)' }}
                >
                  Record quick intervention
                </Button>
              </Tooltip>
            </Stack>
          </Stack>
        </Paper>
      </motion.section>

      <Dialog open={activeDialog !== null} onClose={() => setActiveDialog(null)} maxWidth="sm" fullWidth>
        <DialogTitle sx={{ fontWeight: 700 }}>
          {activeDialog === 'household'
            ? 'Add household snapshot'
            : activeDialog === 'scenario'
              ? 'Draft a scenario'
              : 'Log intervention'}
        </DialogTitle>
        <DialogContent dividers sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
          <TextField
            label={activeDialog === 'intervention' ? 'Intervention title' : 'Name'}
            fullWidth
            value={formState.name}
            onChange={(event) => setFormState((prev) => ({ ...prev, name: event.target.value }))}
          />
          <TextField
            label="Description"
            fullWidth
            multiline
            rows={4}
            value={formState.detail}
            onChange={(event) => setFormState((prev) => ({ ...prev, detail: event.target.value }))}
          />
          <TextField
            label={activeDialog === 'household' ? 'Monthly electricity (kWh)' : 'Projected impact'}
            fullWidth
            value={formState.value}
            onChange={(event) => setFormState((prev) => ({ ...prev, value: event.target.value }))}
          />
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setActiveDialog(null)}>Cancel</Button>
          <Button variant="contained" color="success" onClick={handleSubmitDialog}>
            Save
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  )
}

export default Dashboard