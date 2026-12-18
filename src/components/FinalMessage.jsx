import Section from './Section'
import Reveal from './Reveal'
import Cat from './Cat'
import { Decor } from './Doodles'
import { finale, site } from '../data/content'

const decor = [
  { type: 'star', x: '6%', y: '3%', size: 14, anim: 'twinkle', dur: 3.8 },
  { type: 'sparkle', x: '90%', y: '3%', size: 18, anim: 'twinkle', dur: 4.4, delay: 0.9 },
  { type: 'star', x: '76%', y: '40%', size: 12, anim: 'twinkle', dur: 3.2, delay: 1.5, hideOnMobile: true },
  { type: 'paw', x: '8%', y: '56%', size: 24, rot: -12, dur: 10, color: '#E9B3C6', hideOnMobile: true },
]

export default function FinalMessage() {
  return (
    <Section id="final" label="The final note" tone="from-petal/60 via-blush to-cream" className="!pb-12">
      <Decor items={decor} />
      <div className="relative z-10 w-full max-w-xl text-center">
        <Reveal>
          <h2 className="font-display text-3xl font-semibold leading-snug sm:text-5xl">{finale.heading}</h2>
        </Reveal>

        <div className="mt-8 space-y-4 text-lg leading-relaxed text-cocoa/90 sm:text-xl">
          {finale.paragraphs.map((p, i) => (
            <Reveal key={p} delay={0.05 * i}>
              <p>{p}</p>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.1}>
          <p className="mt-8 font-hand text-[1.7rem] leading-snug text-cocoa sm:text-3xl">{finale.signature}</p>
        </Reveal>

        <Reveal delay={0.1} className="mt-10">
          <div className="bounce-soft mx-auto w-36 sm:w-40">
            <Cat expression="sleepy" label="A small cat sitting peacefully" />
          </div>
        </Reveal>

        <footer className="mt-10 border-t border-cocoa/10 pt-6">
          <p className="font-semibold text-cocoa">{finale.footerTitle}</p>
          <p className="mt-1 text-sm text-taupe">{finale.footerNote}</p>
          <p className="mt-3 font-hand text-lg text-taupe/90">{site.tagline}</p>
        </footer>
      </div>
    </Section>
  )
}
