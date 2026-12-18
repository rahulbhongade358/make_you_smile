import { useEffect, useState } from 'react'
import { motion, useScroll, useSpring, useReducedMotion } from 'motion/react'
import { sections } from '../data/content'

// A slim top bar everywhere, plus little dots on wider screens. Purely optional.
export default function ProgressIndicator() {
  const reduced = useReducedMotion()
  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 28, mass: 0.4 })
  const [active, setActive] = useState('welcome')

  useEffect(() => {
    const obs = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: '-45% 0px -45% 0px' }
    )
    sections.forEach((s) => {
      const el = document.getElementById(s.id)
      if (el) obs.observe(el)
    })
    return () => obs.disconnect()
  }, [])

  const go = (id) =>
    document.getElementById(id)?.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'start' })

  return (
    <>
      <motion.div
        aria-hidden="true"
        style={{ scaleX: reduced ? scrollYProgress : scaleX, transformOrigin: '0 50%' }}
        className="fixed inset-x-0 top-0 z-50 h-[3px] bg-gradient-to-r from-[#F0B9CB] via-[#CDBFEA] to-[#F4D58A]"
      />
      <nav aria-label="Page sections" className="fixed right-4 top-1/2 z-40 hidden -translate-y-1/2 flex-col gap-3 md:flex">
        {sections.map((s) => (
          <button
            key={s.id}
            onClick={() => go(s.id)}
            aria-label={s.label}
            title={s.label}
            className="group flex h-4 w-4 items-center justify-center"
          >
            <span
              className={`block rounded-full transition-all duration-300 ${
                active === s.id ? 'h-3 w-3 bg-[#E9A9BE]' : 'h-2 w-2 bg-cocoa/20 group-hover:bg-cocoa/40'
              }`}
            />
          </button>
        ))}
      </nav>
    </>
  )
}
