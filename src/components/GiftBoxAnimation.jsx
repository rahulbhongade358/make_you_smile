import { useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import Section from './Section'
import Reveal from './Reveal'
import { Decor } from './Doodles'
import { surprise } from '../data/content'

const decor = [
  { type: 'star', x: '8%', y: '5%', size: 16, anim: 'twinkle', dur: 3.5 },
  { type: 'sparkle', x: '88%', y: '5%', size: 18, anim: 'twinkle', dur: 4.1, delay: 0.7 },
  { type: 'paw', x: '8%', y: '74%', size: 26, rot: -16, dur: 9, color: '#D8CDF0' },
  { type: 'paw', x: '88%', y: '70%', size: 30, rot: 14, dur: 8, delay: 1, color: '#EBC0D0' },
  { type: 'sparkle', x: '70%', y: '90%', size: 14, anim: 'twinkle', dur: 3.3, delay: 1.5 },
]

// small burst of confetti stars when the box opens
const BURST = [
  { x: -90, y: -120, c: '#F4D58A', s: 14, r: 40 },
  { x: -50, y: -170, c: '#EBC0D0', s: 10, r: -20 },
  { x: 0, y: -190, c: '#CDBFEA', s: 16, r: 15 },
  { x: 55, y: -165, c: '#F4D58A', s: 11, r: -35 },
  { x: 95, y: -115, c: '#EBC0D0', s: 14, r: 25 },
  { x: -120, y: -60, c: '#CDBFEA', s: 10, r: 10 },
  { x: 120, y: -55, c: '#F4D58A', s: 10, r: -10 },
]

const ease = [0.22, 1, 0.36, 1]

function Box({ open }) {
  return (
    <svg viewBox="0 -40 240 270" className="mx-auto w-64 overflow-visible sm:w-72" role="img" aria-label={open ? 'An opened gift box with a little cat peeking out' : 'A pastel gift box with a ribbon'}>
      <ellipse cx="120" cy="212" rx="86" ry="8" fill="#51433D" opacity=".08" />

      {/* little cat peeking out (sits behind the front of the box) */}
      <motion.g
        initial={false}
        animate={{ y: open ? -58 : 6, opacity: open ? 1 : 0 }}
        transition={{ delay: open ? 0.55 : 0, duration: 0.6, ease }}
      >
        <path d="M92 118 L92 84 L112 100 Z" fill="#F7DDBF" stroke="#F7DDBF" strokeWidth="6" strokeLinejoin="round" />
        <path d="M148 118 L148 84 L128 100 Z" fill="#F7DDBF" stroke="#F7DDBF" strokeWidth="6" strokeLinejoin="round" />
        <circle cx="120" cy="124" r="30" fill="#F7DDBF" />
        <path d="M105 122 q5 -7 10 0 M125 122 q5 -7 10 0" fill="none" stroke="#51433D" strokeWidth="3" strokeLinecap="round" />
        <path d="M117 130 h6 l-3 4z" fill="#E48CA3" stroke="#E48CA3" strokeLinejoin="round" />
        <circle cx="98" cy="132" r="5" fill="#F2B3C3" opacity=".7" />
        <circle cx="142" cy="132" r="5" fill="#F2B3C3" opacity=".7" />
      </motion.g>

      {/* base */}
      <rect x="38" y="104" width="164" height="104" rx="12" fill="#D9CFF0" />
      <rect x="108" y="104" width="24" height="104" fill="#F0B9CB" />
      {/* cat sticker on the front */}
      <g transform="translate(60 150)">
        <circle cx="16" cy="18" r="20" fill="#FFF9F2" stroke="#fff" strokeWidth="3" />
        <path d="M4 10 L6 -2 L16 5 Z M28 10 L26 -2 L16 5 Z" fill="#F7DDBF" stroke="#F7DDBF" strokeWidth="2.5" strokeLinejoin="round" />
        <circle cx="16" cy="18" r="13" fill="#F7DDBF" />
        <circle cx="11" cy="17" r="1.8" fill="#51433D" />
        <circle cx="21" cy="17" r="1.8" fill="#51433D" />
        <path d="M14 21 q2 2.5 4 0" fill="none" stroke="#51433D" strokeWidth="1.4" strokeLinecap="round" />
      </g>

      {/* lid + bow */}
      <motion.g
        initial={false}
        animate={open ? { y: -96, x: 44, rotate: 18 } : { y: 0, x: 0, rotate: 0 }}
        transition={{ delay: open ? 0.3 : 0, duration: 0.7, ease }}
        style={{ originX: 0.5, originY: 1, transformBox: 'fill-box' }}
      >
        <rect x="28" y="72" width="184" height="40" rx="12" fill="#E4D9F6" />
        <rect x="108" y="72" width="24" height="40" fill="#F4C5D4" />
        {/* bow */}
        <motion.g
          initial={false}
          animate={open ? { rotate: [0, -10, 10, -6, 0], scale: [1, 1.08, 1.08, 1, 1] } : { rotate: 0, scale: 1 }}
          transition={{ duration: 0.6 }}
          style={{ transformBox: 'fill-box', originX: 0.5, originY: 0.9 }}
        >
          <ellipse cx="97" cy="60" rx="22" ry="13" transform="rotate(-22 97 60)" fill="#F0B9CB" />
          <ellipse cx="143" cy="60" rx="22" ry="13" transform="rotate(22 143 60)" fill="#F0B9CB" />
          <ellipse cx="97" cy="60" rx="10" ry="5" transform="rotate(-22 97 60)" fill="#F7D3DF" />
          <ellipse cx="143" cy="60" rx="10" ry="5" transform="rotate(22 143 60)" fill="#F7D3DF" />
          <circle cx="120" cy="68" r="10" fill="#E79DB5" />
        </motion.g>
      </motion.g>
    </svg>
  )
}

export default function GiftBoxAnimation() {
  const reduced = useReducedMotion()
  const [open, setOpen] = useState(false)

  return (
    <Section id="surprise" label="The little surprise" tone="from-[#FFF6E0] to-petal/60">
      <Decor items={decor} />
      <div className="relative z-10 w-full max-w-md text-center">
        <Reveal>
          <p className="eyebrow">{surprise.eyebrow}</p>
          <h2 className="mt-1 font-display text-4xl font-semibold sm:text-5xl">{surprise.heading}</h2>
        </Reveal>

        <Reveal delay={0.1} className="relative mt-12">
          <div className="relative">
            <Box open={open} />
            {/* confetti */}
            {!reduced && (
              <div aria-hidden="true" className="pointer-events-none absolute left-1/2 top-[45%]">
                <AnimatePresence>
                  {open &&
                    BURST.map((b, i) => (
                      <motion.svg
                        key={i}
                        viewBox="0 0 24 24"
                        className="absolute -ml-2"
                        style={{ width: b.s, height: b.s }}
                        initial={{ x: 0, y: 0, opacity: 0, scale: 0.3, rotate: 0 }}
                        animate={{ x: b.x, y: b.y, opacity: [0, 1, 1, 0], scale: 1, rotate: b.r * 4 }}
                        transition={{ delay: 0.5 + i * 0.03, duration: 1.4, ease: 'easeOut' }}
                      >
                        <path d="M12 0C13 8 16 11 24 12C16 13 13 16 12 24C11 16 8 13 0 12C8 11 11 8 12 0Z" fill={b.c} />
                      </motion.svg>
                    ))}
                </AnimatePresence>
              </div>
            )}
          </div>

          <div className="mt-6">
            <button onClick={() => setOpen((o) => !o)} className={open ? 'btn-soft' : 'btn-primary'} aria-expanded={open}>
              {open ? surprise.closeButton : surprise.button}
            </button>
          </div>

          {/* the message */}
          <div aria-live="polite">
            <AnimatePresence>
              {open && (
                <motion.div
                  key="message"
                  initial={{ opacity: 0, y: 24, scale: 0.96 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 10, transition: { duration: 0.25 } }}
                  transition={{ delay: 0.9, duration: 0.7, ease }}
                  className="paper mx-auto mt-8 max-w-sm rounded-[1.75rem] border border-[#EFE3D6] px-7 py-8 shadow-lift"
                >
                  <p className="font-display text-3xl font-semibold">{surprise.reveal.title}</p>
                  <div className="mt-3 space-y-2 font-hand text-[1.6rem] leading-snug text-cocoa">
                    {surprise.reveal.lines.map((l) => (
                      <p key={l}>{l}</p>
                    ))}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </Reveal>
      </div>
    </Section>
  )
}
