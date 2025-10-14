import { memo } from 'react'
import { motion, type Variants } from 'framer-motion'

const auroraVariants: Variants = {
  animate: {
    x: ['-10%', '10%', '-5%'],
    y: ['-20%', '10%', '0%'],
    rotate: [0, 10, -5],
    transition: {
      duration: 18,
      repeat: Infinity,
      repeatType: 'reverse' as const,
      ease: 'linear',
    },
  },
}

const AuroraBackground = memo(() => {
  const shapes = [
    { background: 'radial-gradient(circle at 20% 20%, rgba(83, 195, 255, 0.45), transparent 60%)' },
    { background: 'radial-gradient(circle at 80% 30%, rgba(18, 215, 117, 0.4), transparent 65%)' },
    { background: 'radial-gradient(circle at 50% 80%, rgba(255, 186, 73, 0.35), transparent 55%)' },
  ]

  return (
    <div className="aurora-background" aria-hidden>
      {shapes.map((shape, index) => (
        <motion.div
          key={index}
          className="aurora-shape"
          variants={auroraVariants}
          animate="animate"
          style={shape}
          transition={{ delay: index * 3 }}
        />
      ))}
      <motion.div
        className="aurora-grid"
        animate={{ backgroundPosition: ['0% 0%', '100% 100%'] }}
        transition={{ duration: 30, repeat: Infinity, ease: 'linear' }}
      />
    </div>
  )
})

AuroraBackground.displayName = 'AuroraBackground'

export default AuroraBackground
