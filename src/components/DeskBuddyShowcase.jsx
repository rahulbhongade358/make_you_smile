import { useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { ZoomIn } from 'lucide-react'
import Section from './Section'
import Reveal from './Reveal'
import Cat from './Cat'
import { Decor } from './Doodles'
import { deskBuddy } from '../data/content'

const imgUrl = (file) => `${import.meta.env.BASE_URL}images/${file}`

const decor = [
  { type: 'sparkle', x: '4%', y: '3%', size: 18, anim: 'twinkle', dur: 3.6 },
  { type: 'star', x: '92%', y: '3%', size: 14, anim: 'twinkle', dur: 4.2, delay: 1 },
  { type: 'paw', x: '92%', y: '60%', size: 26, rot: 14, dur: 9, color: '#E9B3C6', hideOnMobile: true },
  { type: 'sparkle', x: '4%', y: '78%', size: 16, anim: 'twinkle', dur: 3.2, delay: 0.5 },
]

/* Shows the real photo; if the file isn't there yet, shows a gentle placeholder instead of a broken image. */
function Photo({ item, className = '', imgClass = '', compact = false }) {
  const [failed, setFailed] = useState(false)
  if (failed) {
    return (
      <div className={`flex flex-col items-center justify-center gap-2 bg-gradient-to-br from-petal to-lilac p-4 text-center ${className}`}>
        <Cat expression="curious" className="w-1/3 min-w-[3rem] max-w-[7rem]" label="" />
        {!compact && (
          <p className="font-hand text-lg text-taupe">{import.meta.env.DEV ? `Add public/images/${item.file}` : 'Photo coming soon'}</p>
        )}
      </div>
    )
  }
  return <img src={imgUrl(item.file)} alt={item.alt} loading="lazy" draggable="false" onError={() => setFailed(true)} className={`${className} ${imgClass}`} />
}

export default function DeskBuddyShowcase() {
  const [index, setIndex] = useState(0)
  const [zoom, setZoom] = useState(false)
  const [origin, setOrigin] = useState('50% 50%')
  const current = deskBuddy.images[index]

  const select = (i) => {
    setIndex(i)
    setZoom(false)
  }

  const toggleZoom = (e) => {
    const r = e.currentTarget.getBoundingClientRect()
    setOrigin(`${((e.clientX - r.left) / r.width) * 100}% ${((e.clientY - r.top) / r.height) * 100}%`)
    setZoom((z) => !z)
  }

  return (
    <Section id="deskbuddy" label="Your desk buddy" tone="from-lilac to-cream">
      <Decor items={decor} />
      <div className="relative z-10 grid w-full max-w-5xl gap-x-16 gap-y-8 lg:grid-cols-[1.1fr_1fr]">
        {/* title */}
        <Reveal className="text-center lg:col-start-2 lg:row-start-1 lg:self-end lg:text-left">
          <p className="eyebrow">the main surprise</p>
          <h2 className="mt-1 font-display text-4xl font-semibold leading-tight sm:text-5xl">{deskBuddy.title}</h2>
          <p className="mt-3 text-lg text-taupe">{deskBuddy.subtitle}</p>
        </Reveal>

        {/* gallery */}
        <Reveal className="lg:col-start-1 lg:row-span-2 lg:row-start-1">
          <div className="relative mx-auto w-full max-w-md">
            {/* soft glow behind the product */}
            <div aria-hidden="true" className="absolute inset-x-6 top-8 -z-0 h-3/4 rounded-full bg-petal/70 blur-3xl" />
            <div className="bob">
            <button
              type="button"
              onClick={toggleZoom}
              aria-label={zoom ? 'Zoom out' : 'Zoom in on the photo'}
              className={`relative block aspect-[4/5] w-full overflow-hidden rounded-[2rem] border-[6px] border-white bg-white shadow-lift ${zoom ? 'cursor-zoom-out' : 'cursor-zoom-in'}`}
            >
              <AnimatePresence mode="wait">
                <motion.div
                  key={current.file}
                  className="absolute inset-0"
                  initial={{ opacity: 0, scale: 1.03 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.35 }}
                >
                  <div
                    className="h-full w-full transition-transform duration-500 ease-out"
                    style={{ transform: zoom ? 'scale(1.8)' : 'scale(1)', transformOrigin: origin }}
                  >
                    <Photo item={current} className="h-full w-full" imgClass="object-cover" />
                  </div>
                </motion.div>
              </AnimatePresence>
              <span className="absolute bottom-3 right-3 flex items-center gap-1.5 rounded-full bg-white/85 px-3 py-1.5 text-xs font-semibold text-cocoa/80 shadow-soft backdrop-blur">
                <ZoomIn size={14} aria-hidden="true" />
                {zoom ? 'Tap to zoom out' : deskBuddy.zoomHint}
              </span>
            </button>
            </div>

            <div className="mt-5 grid grid-cols-4 gap-2.5 sm:gap-3" role="tablist" aria-label="Photos">
              {deskBuddy.images.map((img, i) => (
                <button
                  key={img.file}
                  role="tab"
                  aria-selected={i === index}
                  aria-label={img.label}
                  onClick={() => select(i)}
                  className={`group relative overflow-hidden rounded-2xl border-2 bg-white transition duration-300 ${
                    i === index ? 'border-[#E9A9BE] shadow-soft' : 'border-white/80 opacity-80 hover:opacity-100'
                  }`}
                >
                  <div className="aspect-square">
                    <Photo item={img} compact className="h-full w-full" imgClass="object-cover" />
                  </div>
                  <span className="block bg-white/90 py-1 text-[11px] font-semibold text-taupe">{img.label}</span>
                </button>
              ))}
            </div>
          </div>
        </Reveal>

        {/* details */}
        <div className="text-center lg:col-start-2 lg:row-start-2 lg:self-start lg:text-left">
          <Reveal>
            <dl className="mx-auto max-w-sm divide-y divide-cocoa/10 rounded-3xl border border-white/80 bg-white/60 px-5 py-1 text-left shadow-soft backdrop-blur lg:mx-0">
              {deskBuddy.specs.map((s) => (
                <div key={s.label} className="flex items-baseline justify-between gap-4 py-3">
                  <dt className="text-sm font-semibold uppercase tracking-wide text-taupe">{s.label}</dt>
                  <dd className="text-right text-cocoa">{s.value}</dd>
                </div>
              ))}
            </dl>
          </Reveal>

          <Reveal delay={0.1}>
            <p className="mx-auto mt-6 max-w-sm rounded-3xl bg-butter/70 px-6 py-5 font-hand text-[1.6rem] leading-snug text-cocoa shadow-soft lg:mx-0">
              {deskBuddy.note}
            </p>
          </Reveal>
        </div>
      </div>
    </Section>
  )
}
