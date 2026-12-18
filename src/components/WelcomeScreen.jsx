import { motion, useReducedMotion } from 'motion/react'
import Cat from './Cat'
import Section from './Section'
import { Decor } from './Doodles'
import { welcome } from '../data/content'

const decor = [
  { type: 'paw', x: '8%', y: '14%', size: 34, rot: -18, dur: 8, delay: 0.2, color: '#EBC0D0' },
  { type: 'paw', x: '84%', y: '20%', size: 28, rot: 20, dur: 9, delay: 1.2, color: '#D8CDF0' },
  { type: 'paw', x: '14%', y: '70%', size: 26, rot: 12, dur: 10, delay: 0.7, color: '#F4D58A' },
  { type: 'paw', x: '80%', y: '68%', size: 36, rot: -12, dur: 8.5, delay: 1.8, color: '#EBC0D0' },
  { type: 'star', x: '22%', y: '28%', size: 16, anim: 'twinkle', dur: 3.6, delay: 0.3 },
  { type: 'star', x: '72%', y: '12%', size: 14, anim: 'twinkle', dur: 4.2, delay: 1.1 },
  { type: 'sparkle', x: '88%', y: '44%', size: 18, anim: 'twinkle', dur: 3.2, delay: 0.6 },
  { type: 'sparkle', x: '6%', y: '46%', size: 14, anim: 'twinkle', dur: 4, delay: 1.6 },
  { type: 'star', x: '60%', y: '82%', size: 12, anim: 'twinkle', dur: 3.8, delay: 0.9, hideOnMobile: true },
  { type: 'sparkle', x: '36%', y: '10%', size: 12, anim: 'twinkle', dur: 3.4, delay: 2, hideOnMobile: true },
]

export default function WelcomeScreen() {
  const reduced = useReducedMotion()
  const letters = Array.from(welcome.heading)

  const goNext = () =>
    document.getElementById('letter')?.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'start' })

  return (
    <Section
      id="welcome"
      label="Introduction"
      tone="from-cream via-cream to-cream"
      className="!pb-24"
    >
      {/* soft glows */}
      <div
        aria-hidden="true"
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(60% 45% at 50% 38%, rgba(243,220,229,.75), transparent 70%), radial-gradient(45% 35% at 85% 90%, rgba(234,229,245,.8), transparent 70%), radial-gradient(40% 30% at 10% 8%, rgba(255,240,201,.7), transparent 70%)',
        }}
      />
      <Decor items={decor} />

      <div className="relative z-10 flex w-full max-w-xl flex-col items-center text-center">
        <motion.div
          initial={{ opacity: 0, y: 30, scale: 0.92 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          className="bounce-soft w-44 sm:w-56"
        >
          <Cat expression="open" autoBlink label="A cute cat sitting and waving its tail" />
        </motion.div>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5, duration: 0.8 }}
          className="eyebrow mt-4"
        >
          {welcome.eyebrow}
        </motion.p>

        <h1 aria-label={welcome.heading} className="mt-1 font-display text-5xl font-semibold tracking-tight text-cocoa sm:text-7xl">
          {letters.map((ch, i) => (
            <motion.span
              key={i}
              aria-hidden="true"
              className="inline-block"
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.55 + i * 0.07, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            >
              {ch === ' ' ? '\u00A0' : ch}
            </motion.span>
          ))}
        </h1>

        <div className="mt-5 space-y-1.5 text-lg text-cocoa/90 sm:text-xl">
          {welcome.lines.map((line, i) => (
            <motion.p
              key={line}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.4 + i * 0.35, duration: 0.7 }}
              className={i === 1 ? 'text-taupe' : ''}
            >
              {line}
            </motion.p>
          ))}
        </div>

        <motion.button
          onClick={goNext}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 2.2, duration: 0.7 }}
          className="btn-primary mt-9"
        >
          {welcome.button}
        </motion.button>
      </div>

      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2.6, duration: 1 }}
        className="absolute bottom-[max(1.5rem,env(safe-area-inset-bottom))] left-0 right-0 z-10 text-center font-hand text-xl text-taupe"
      >
        {welcome.footer}
      </motion.p>
    </Section>
  )
}
