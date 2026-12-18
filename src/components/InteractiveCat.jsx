import { useCallback, useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import Section from './Section'
import Reveal from './Reveal'
import Cat from './Cat'
import { Paw, Decor } from './Doodles'
import { playground } from '../data/content'

const ORDER = ['happy', 'sleepy', 'curious', 'blinking', 'surprised']
const LABELS = { happy: 'Happy', sleepy: 'Sleepy', curious: 'Curious', blinking: 'Blinking', surprised: 'Surprised' }

const decor = [
  { type: 'star', x: '6%', y: '5%', size: 14, anim: 'twinkle', dur: 3.6 },
  { type: 'sparkle', x: '90%', y: '5%', size: 18, anim: 'twinkle', dur: 4, delay: 0.8 },
  { type: 'paw', x: '5%', y: '82%', size: 24, rot: -14, dur: 9, color: '#EBC0D0', hideOnMobile: true },
  { type: 'star', x: '92%', y: '78%', size: 14, anim: 'twinkle', dur: 3.4, delay: 1.3 },
]

export default function InteractiveCat() {
  const reduced = useReducedMotion()
  const [expression, setExpression] = useState('happy')
  const [message, setMessage] = useState({ id: 0, text: playground.intro })
  const [pulse, setPulse] = useState(0)
  const [paws, setPaws] = useState([])
  const lastText = useRef(playground.intro)
  const step = useRef(0)

  const say = useCallback((list) => {
    // pick a random line, avoiding an immediate repeat
    const pool = list.filter((t) => t !== lastText.current)
    const text = pool[Math.floor(Math.random() * pool.length)] ?? list[0]
    lastText.current = text
    setMessage((m) => ({ id: m.id + 1, text }))
  }, [])

  const messagesFor = (expr) => {
    const special = playground.byExpression[expr]
    return special ?? playground.general
  }

  const changeTo = (expr) => {
    setExpression(expr)
    say(messagesFor(expr))
  }

  const onBody = () => changeTo(ORDER[(ORDER.indexOf(expression) + 1) % ORDER.length])

  const onHead = () => {
    setPulse((p) => p + 1)
    setExpression('happy')
    say(playground.headPats)
  }

  // little paw prints now and then (skipped when reduced motion is on)
  useEffect(() => {
    if (reduced) return
    const timer = setInterval(() => {
      if (document.hidden) return
      const i = step.current++
      const x = 8 + ((i * 13) % 84)
      const id = `${Date.now()}-${i}`
      setPaws((p) => [...p.slice(-5), { id, x, y: i % 2 ? 6 : 16, rot: (i % 2 ? 1 : -1) * 14 + (i % 3) * 4 }])
      setTimeout(() => setPaws((p) => p.filter((q) => q.id !== id)), 3600)
    }, 3200)
    return () => clearInterval(timer)
  }, [reduced])

  return (
    <Section id="playground" label="Interactive cat playground" tone="from-cream to-[#FFF6E0]">
      <Decor items={decor} />
      <div className="relative z-10 w-full max-w-lg text-center">
        <Reveal>
          <p className="eyebrow">{playground.eyebrow}</p>
          <h2 className="mt-1 font-display text-4xl font-semibold sm:text-5xl">{playground.heading}</h2>
          <p className="mx-auto mt-3 max-w-sm text-taupe">{playground.hint}</p>
        </Reveal>

        <Reveal delay={0.1} className="mt-10">
          {/* speech bubble (fixed height so nothing jumps) */}
          <div className="relative mx-auto flex h-24 max-w-xs items-end justify-center">
            <AnimatePresence mode="wait">
              <motion.div
                key={message.id}
                initial={{ opacity: 0, y: 10, scale: 0.92 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -6, scale: 0.96 }}
                transition={{ duration: 0.25 }}
                className="relative rounded-3xl border border-cocoa/10 bg-white px-5 py-3 font-hand text-[1.55rem] leading-tight text-cocoa shadow-soft"
                role="status"
                aria-live="polite"
              >
                {message.text}
                <span aria-hidden="true" className="absolute -bottom-2 left-1/2 h-4 w-4 -translate-x-1/2 rotate-45 border-b border-r border-cocoa/10 bg-white" />
              </motion.div>
            </AnimatePresence>
          </div>

          {/* stage */}
          <div className="relative mx-auto mt-3 w-full max-w-sm overflow-hidden rounded-[2rem] border border-white/80 bg-white/50 pb-8 pt-4 shadow-soft">
            <div aria-hidden="true" className="absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-petal/70 to-transparent" />
            <AnimatePresence>
              {paws.map((p) => (
                <motion.span
                  key={p.id}
                  aria-hidden="true"
                  className="pointer-events-none absolute"
                  style={{ left: `${p.x}%`, bottom: `${p.y}px` }}
                  initial={{ opacity: 0, scale: 0.5 }}
                  animate={{ opacity: 0.7, scale: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.5 }}
                >
                  <Paw className="h-6 w-6" color="#E9B3C6" />
                </motion.span>
              ))}
            </AnimatePresence>
            <motion.div whileTap={{ scale: 0.97 }} className="bounce-soft relative mx-auto w-56 sm:w-64">
              <Cat
                expression={expression}
                headPulse={pulse}
                onHeadClick={onHead}
                onBodyClick={onBody}
                autoBlink
                label="An interactive cartoon cat. Tap its body to change its mood, or its head for a pat."
              />
            </motion.div>
          </div>

          {/* mood chips: an optional, more direct way to try each expression */}
          <div className="mt-6 flex flex-wrap justify-center gap-2" role="group" aria-label="Cat moods">
            {ORDER.map((e) => (
              <button
                key={e}
                onClick={() => changeTo(e)}
                aria-pressed={expression === e}
                className={`btn-soft !min-h-[40px] !px-4 ${expression === e ? '!bg-petal !border-[#E9A9BE]/60' : ''}`}
              >
                {LABELS[e]}
              </button>
            ))}
          </div>
        </Reveal>
      </div>
    </Section>
  )
}
