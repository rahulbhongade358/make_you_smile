import { motion } from 'motion/react'
import Section from './Section'
import Reveal from './Reveal'
import Cat from './Cat'
import { Decor } from './Doodles'
import { friendship } from '../data/content'

const decor = [
  { type: 'star', x: '5%', y: '3%', size: 16, anim: 'twinkle', dur: 3.4, delay: 0.2 },
  { type: 'sparkle', x: '90%', y: '3%', size: 18, anim: 'twinkle', dur: 4, delay: 0.8 },
  { type: 'fish', x: '4%', y: '42%', size: 52, rot: -14, dur: 9, color: '#BFD9E6', hideOnMobile: true },
  { type: 'yarn', x: '88%', y: '46%', size: 46, rot: 10, dur: 8, delay: 1, hideOnMobile: true },
  { type: 'paw', x: '80%', y: '88%', size: 26, rot: 16, dur: 8, delay: 0.5, color: '#E9B3C6' },
  { type: 'cloud', x: '10%', y: '86%', size: 70, dur: 12, drift: 8, opacity: 0.8, hideOnMobile: true },
  { type: 'star', x: '50%', y: '95%', size: 14, anim: 'twinkle', dur: 3.8, delay: 1.4 },
  { type: 'sparkle', x: '30%', y: '2%', size: 12, anim: 'twinkle', dur: 3.2, delay: 1.7 },
]

export default function FriendshipCorner() {
  const tilts = ['-rotate-1', 'rotate-1', 'rotate-[0.6deg]', '-rotate-[0.8deg]']

  return (
    <Section id="corner" label="Friendship corner" tone="from-blush to-lilac">
      <Decor items={decor} />
      <div className="relative z-10 w-full max-w-4xl">
        <Reveal className="mx-auto max-w-lg text-center">
          <p className="eyebrow">a little friendship corner</p>
          <h2 className="mt-1 font-display text-3xl font-semibold leading-snug sm:text-5xl">{friendship.heading}</h2>
        </Reveal>

        <ul className="mt-20 grid gap-x-8 gap-y-24 sm:grid-cols-2">
          {friendship.messages.map((m, i) => (
            <Reveal as="li" key={m.text} delay={(i % 2) * 0.12} className="list-none">
              <motion.div
                whileHover={{ y: -6 }}
                className={`group relative rounded-[1.75rem] border border-white/70 ${m.tone} px-6 pb-8 pt-9 text-center shadow-soft transition-shadow hover:shadow-lift ${tilts[i % 4]}`}
              >
                <div className="absolute bottom-[calc(100%-7px)] left-1/2 w-24 -translate-x-1/2 transition-transform duration-500 group-hover:-translate-y-1.5">
                  <Cat expression={m.cat} autoBlink label="" />
                </div>
                <p className="font-hand text-[1.7rem] leading-snug text-cocoa sm:text-3xl">{m.text}</p>
              </motion.div>
            </Reveal>
          ))}
        </ul>
      </div>
    </Section>
  )
}
