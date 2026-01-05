import { motion } from 'framer-motion'

function SpeakyMascot({ size = 48, variant = 'default', animate = false, mood = 'happy' }) {
  const tealColor = variant === 'light' ? '#4DD4D6' : '#35BBBD'
  const blueColor = '#235487'

  // Eye positions based on mood
  const eyeOffsets = {
    happy: { x: 0, y: 0 },
    thinking: { x: 2, y: -1 },
    excited: { x: 0, y: -2 },
  }

  const offset = eyeOffsets[mood] || eyeOffsets.happy

  const mascotVariants = {
    idle: {
      y: [0, -3, 0],
      transition: {
        duration: 2,
        repeat: Infinity,
        ease: 'easeInOut',
      },
    },
    static: {},
  }

  return (
    <motion.svg
      viewBox="0 0 48 48"
      width={size}
      height={size}
      className="speaky-mascot"
      variants={mascotVariants}
      animate={animate ? 'idle' : 'static'}
    >
      {/* Speech bubble body */}
      <motion.path
        d="M6 12C6 8.68629 8.68629 6 12 6H36C39.3137 6 42 8.68629 42 12V27C42 30.3137 39.3137 33 36 33H18L9 42V33H12C8.68629 33 6 30.3137 6 27V12Z"
        fill={tealColor}
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.3 }}
      />

      {/* Left eye white */}
      <motion.circle
        cx={18}
        cy={19}
        r={4}
        fill="white"
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ delay: 0.1, duration: 0.2 }}
      />

      {/* Right eye white */}
      <motion.circle
        cx={30}
        cy={19}
        r={4}
        fill="white"
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ delay: 0.15, duration: 0.2 }}
      />

      {/* Left pupil */}
      <motion.circle
        cx={17 + offset.x}
        cy={18.5 + offset.y}
        r={1.8}
        fill={blueColor}
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ delay: 0.2, duration: 0.2 }}
      />

      {/* Right pupil */}
      <motion.circle
        cx={29 + offset.x}
        cy={18.5 + offset.y}
        r={1.8}
        fill={blueColor}
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ delay: 0.25, duration: 0.2 }}
      />

      {/* Smile (optional for happy mood) */}
      {mood === 'happy' && (
        <motion.path
          d="M20 24C20 24 22 27 24 27C26 27 28 24 28 24"
          stroke={blueColor}
          strokeWidth={2}
          strokeLinecap="round"
          fill="none"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ delay: 0.3, duration: 0.3 }}
        />
      )}

      {/* Thinking dots (for thinking mood) */}
      {mood === 'thinking' && (
        <>
          <motion.circle
            cx={36}
            cy={8}
            r={2}
            fill={tealColor}
            opacity={0.6}
            animate={{ scale: [1, 1.2, 1] }}
            transition={{ duration: 1, repeat: Infinity, delay: 0 }}
          />
          <motion.circle
            cx={40}
            cy={4}
            r={1.5}
            fill={tealColor}
            opacity={0.4}
            animate={{ scale: [1, 1.2, 1] }}
            transition={{ duration: 1, repeat: Infinity, delay: 0.3 }}
          />
        </>
      )}

      {/* Star sparkle (for excited mood) */}
      {mood === 'excited' && (
        <motion.path
          d="M40 8L41 10L43 10L41.5 11.5L42 14L40 12.5L38 14L38.5 11.5L37 10L39 10L40 8Z"
          fill="var(--speaky-gold)"
          animate={{ rotate: [0, 180, 360], scale: [1, 1.2, 1] }}
          transition={{ duration: 2, repeat: Infinity }}
        />
      )}
    </motion.svg>
  )
}

// Animated version for hero sections
export function SpeakyHero({ size = 200 }) {
  return (
    <motion.div
      className="relative"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
    >
      {/* Glow effect */}
      <div
        className="absolute inset-0 rounded-full blur-3xl opacity-30"
        style={{ background: 'var(--speaky-teal)' }}
      />

      <motion.svg
        viewBox="0 0 200 200"
        width={size}
        height={size}
        animate={{ y: [0, -10, 0] }}
        transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
      >
        {/* Large speech bubble */}
        <motion.path
          d="M25 50C25 36.1929 36.1929 25 50 25H150C163.807 25 175 36.1929 175 50V112.5C175 126.307 163.807 137.5 150 137.5H75L37.5 175V137.5H50C36.1929 137.5 25 126.307 25 112.5V50Z"
          fill="#35BBBD"
        />

        {/* Eyes */}
        <circle cx={75} cy={80} r={16} fill="white" />
        <circle cx={125} cy={80} r={16} fill="white" />

        {/* Pupils with animation */}
        <motion.circle
          cx={72}
          cy={78}
          r={7}
          fill="#235487"
          animate={{ cx: [72, 75, 72] }}
          transition={{ duration: 3, repeat: Infinity }}
        />
        <motion.circle
          cx={122}
          cy={78}
          r={7}
          fill="#235487"
          animate={{ cx: [122, 125, 122] }}
          transition={{ duration: 3, repeat: Infinity }}
        />

        {/* Smile */}
        <path
          d="M85 105C85 105 93 118 100 118C107 118 115 105 115 105"
          stroke="#235487"
          strokeWidth={5}
          strokeLinecap="round"
          fill="none"
        />

        {/* Sparkles */}
        <motion.g
          animate={{ rotate: 360 }}
          transition={{ duration: 8, repeat: Infinity, ease: 'linear' }}
          style={{ transformOrigin: '165px 40px' }}
        >
          <path
            d="M165 30L168 38L176 38L170 43L172 51L165 46L158 51L160 43L154 38L162 38L165 30Z"
            fill="#EAA843"
          />
        </motion.g>

        <motion.circle
          cx={35}
          cy={70}
          r={4}
          fill="#EAA843"
          animate={{ scale: [1, 1.3, 1], opacity: [0.6, 1, 0.6] }}
          transition={{ duration: 2, repeat: Infinity }}
        />
      </motion.svg>
    </motion.div>
  )
}

export default SpeakyMascot
