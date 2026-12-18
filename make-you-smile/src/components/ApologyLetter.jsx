import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion, useInView } from 'motion/react'
import Section from './Section'
import Reveal from './Reveal'
import { Paw } from './Doodles'
import { apology } from '../data/content'

/* A small animated envelope. Tap it, or it opens by itself a moment after
   it scrolls into view, so the note is never hidden behind an interaction. */
function Envelope({ open, onOpen }) {
  return (
    <motion.button
      type="button"
      onClick={onOpen}
      aria-label="Open the envelope"
      disabled={open}
      exit={{ opacity: 0, y: 24, scale: 0.9, transition: { duration: 0.5 } }}
      className="relative mx-auto block h-40 w-60 cursor-pointer disabled:cursor-default sm:h-44 sm:w-64"
      style={{ perspective: 900 }}
      whileHover={open ? undefined : { y: -3 }}
    >
      {/* back */}
      <span className="absolute inset-0 rounded-2xl bg-[#E9BCCB] shadow-lift" />
      {/* paper peeking out */}
      <motion.span
        className="paper absolute inset-x-5 top-4 bottom-4 rounded-lg border border-[#EFE3D6]"
        animate={{ y: open ? -46 : 0 }}
        transition={{ delay: open ? 0.35 : 0, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      >
        <span className="absolute left-4 right-4 top-5 h-[3px] rounded bg-petal/80" />
        <span className="absolute left-4 right-10 top-9 h-[3px] rounded bg-petal/60" />
      </motion.span>
      {/* front pocket */}
      <span className="absolute inset-0" style={{ clipPath: 'polygon(0 0, 52% 56%, 0 100%)', background: '#F3D0DC', borderRadius: '1rem' }} />
      <span className="absolute inset-0" style={{ clipPath: 'polygon(100% 0, 48% 56%, 100% 100%)', background: '#F1CAD8', borderRadius: '1rem' }} />
      <span className="absolute inset-0" style={{ clipPath: 'polygon(0 100%, 50% 46%, 100% 100%)', background: '#F6DCE5', borderRadius: '1rem' }} />
      {/* flap */}
      <motion.span
        className="absolute inset-x-0 top-0 h-full"
        style={{
          clipPath: 'polygon(0 0, 100% 0, 50% 58%)',
          background: '#EDBFCF',
          transformOrigin: 'top',
          zIndex: open ? 0 : 3,
        }}
        animate={{ rotateX: open ? 180 : 0 }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      />
      {/* paw seal */}
      <motion.span
        className="absolute left-1/2 top-[50%] z-[4] flex h-9 w-9 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-[#E79DB5] shadow-soft"
        animate={{ opacity: open ? 0 : 1, scale: open ? 0.6 : 1 }}
        transition={{ duration: 0.3 }}
      >
        <Paw className="h-5 w-5" color="#FFF9F2" />
      </motion.span>
    </motion.button>
  )
}

/* turns **bold** markers into highlighted phrases */
function Rich({ text }) {
  return text.split(/(\*\*[^*]+\*\*)/g).map((part, i) =>
    part.startsWith('**') ? (
      <strong key={i} className="font-display font-semibold italic text-cocoa [background:linear-gradient(transparent_62%,#FFF0C9_62%)]">
        {part.slice(2, -2)}
      </strong>
    ) : (
      <span key={i}>{part}</span>
    ),
  )
}

function Letter() {
  const fade = {
    initial: { opacity: 0, y: 12 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, amount: 0.3 },
    transition: { duration: 0.8, ease: 'easeOut' },
  }
  return (
    <motion.article
      initial={{ opacity: 0, y: 40, scale: 0.97 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
      className="paper relative mx-auto w-full max-w-xl rounded-[1.75rem] border border-[#EFE3D6] px-6 pb-12 pt-12 shadow-lift sm:px-12"
    >
      {/* washi tape */}
      <span aria-hidden="true" className="absolute -top-3 left-1/2 h-7 w-24 -translate-x-1/2 -rotate-2 rounded-sm bg-butter/90 shadow-soft" />
      <span aria-hidden="true" className="absolute -top-2 left-6 h-6 w-14 rotate-[-14deg] rounded-sm bg-lilac/90" />

      <motion.p {...fade} className="mb-5 font-hand text-[2rem] font-semibold leading-tight text-cocoa sm:text-4xl">
        {apology.greeting}
      </motion.p>

      <div className="space-y-5 text-[1.03rem] leading-[1.8] text-cocoa/90 sm:text-[1.08rem]">
        {apology.paragraphs.map((p) => (
          <motion.p key={p} {...fade}>
            <Rich text={p} />
          </motion.p>
        ))}
      </div>

      <motion.p {...fade} className="mt-9 font-hand text-[1.9rem] font-semibold italic leading-tight text-cocoa sm:text-[2.1rem]">
        {apology.signoff}
      </motion.p>

      <Paw className="absolute bottom-5 right-6 h-8 w-8 opacity-60" color="#EBC0D0" />
    </motion.article>
  )
}

export default function ApologyLetter() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, amount: 0.55 })
  const [open, setOpen] = useState(false)
  const [showLetter, setShowLetter] = useState(false)

  // opens by itself shortly after it comes into view (tapping is optional)
  useEffect(() => {
    if (!inView || open) return
    const t = setTimeout(() => setOpen(true), 1500)
    return () => clearTimeout(t)
  }, [inView, open])

  useEffect(() => {
    if (!open) return
    const t = setTimeout(() => setShowLetter(true), 1250)
    return () => clearTimeout(t)
  }, [open])

  return (
    <Section id="letter" label="A small apology" tone="from-cream to-blush" className="justify-start sm:justify-center">
      <div ref={ref} className="relative z-10 flex w-full max-w-xl flex-col items-center">
        <Reveal className="text-center">
          <p className="eyebrow">{apology.eyebrow}</p>
          <h2 className="mt-1 font-display text-4xl font-semibold leading-tight sm:text-5xl">{apology.heading}</h2>
        </Reveal>

        <div className="mt-10 w-full">
          <AnimatePresence mode="wait">
            {!showLetter ? (
              <motion.div key="env" exit={{ opacity: 0, transition: { duration: 0.35 } }} className="pt-10">
                <Envelope open={open} onOpen={() => setOpen(true)} />
                <p className="mt-6 text-center font-hand text-xl text-taupe">{apology.envelopeHint}</p>
              </motion.div>
            ) : (
              <Letter key="letter" />
            )}
          </AnimatePresence>
        </div>

      </div>
    </Section>
  )
}
