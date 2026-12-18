// Small, lightweight SVG doodles. All decorative (aria-hidden by the wrappers).

export function Paw({ className = '', color = '#E9B3C6' }) {
  return (
    <svg viewBox="0 0 40 40" className={className} fill={color} aria-hidden="true">
      <ellipse cx="20" cy="26" rx="9" ry="7.5" />
      <ellipse cx="8.5" cy="17" rx="3.8" ry="4.6" transform="rotate(-18 8.5 17)" />
      <ellipse cx="15.5" cy="10" rx="3.8" ry="4.8" transform="rotate(-6 15.5 10)" />
      <ellipse cx="24.5" cy="10" rx="3.8" ry="4.8" transform="rotate(6 24.5 10)" />
      <ellipse cx="31.5" cy="17" rx="3.8" ry="4.6" transform="rotate(18 31.5 17)" />
    </svg>
  )
}

export function Star({ className = '', color = '#F4D58A' }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill={color} stroke={color} strokeWidth="1.5" strokeLinejoin="round" aria-hidden="true">
      <path d="M12 2.5l2.8 6 6.5.8-4.8 4.5 1.3 6.5L12 17l-5.8 3.3 1.3-6.5L2.7 9.3l6.5-.8z" />
    </svg>
  )
}

export function Sparkle({ className = '', color = '#CDBFEA' }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill={color} aria-hidden="true">
      <path d="M12 0C13 8 16 11 24 12C16 13 13 16 12 24C11 16 8 13 0 12C8 11 11 8 12 0Z" />
    </svg>
  )
}

export function Fish({ className = '', color = '#BFD9E6' }) {
  return (
    <svg viewBox="0 0 64 36" className={className} aria-hidden="true">
      <path d="M4 18 C14 4 38 4 46 18 C38 32 14 32 4 18Z" fill={color} />
      <path d="M44 18 L62 6 L58 18 L62 30 Z" fill={color} />
      <circle cx="16" cy="15" r="2.2" fill="#51433D" />
      <path d="M26 10 q4 8 0 16" fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round" opacity=".7" />
    </svg>
  )
}

export function Yarn({ className = '', color = '#F0B9CB' }) {
  return (
    <svg viewBox="0 0 48 48" className={className} aria-hidden="true">
      <circle cx="22" cy="22" r="17" fill={color} />
      <g fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round" opacity=".7">
        <path d="M8 18 q14 8 28 -4" />
        <path d="M7 26 q16 10 31 -4" />
        <path d="M12 9 q8 14 24 14" />
      </g>
      <path d="M36 34 q10 4 8 10 q-2 3 -10 -1" fill="none" stroke={color} strokeWidth="3" strokeLinecap="round" />
    </svg>
  )
}

export function Cloud({ className = '', color = '#FFFFFF' }) {
  return (
    <svg viewBox="0 0 64 32" className={className} fill={color} aria-hidden="true">
      <path d="M14 30a10 10 0 010-20 14 14 0 0126-4 12 12 0 0110 24z" />
    </svg>
  )
}

const MAP = { paw: Paw, star: Star, sparkle: Sparkle, fish: Fish, yarn: Yarn, cloud: Cloud }

// Place decorative items on a section. Positions are fixed (no randomness) so the layout is calm and consistent.
// item: { type, x: '10%', y: '20%', size: 28, color?, anim: 'float' | 'twinkle', delay, dur, rot }
export function Decor({ items }) {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
      {items.map((it, i) => {
        const Icon = MAP[it.type] || Star
        return (
          <span
            key={i}
            className={`absolute block ${it.anim === 'twinkle' ? 'twinkle' : 'float-y'} ${it.hideOnMobile ? 'hidden sm:block' : ''}`}
            style={{
              left: it.x,
              top: it.y,
              width: it.size,
              height: it.size,
              opacity: it.opacity ?? 0.9,
              '--rot': `${it.rot ?? 0}deg`,
              '--delay': `${it.delay ?? 0}s`,
              '--dur': `${it.dur ?? 7}s`,
              '--drift': `${it.drift ?? 14}px`,
              transform: `rotate(${it.rot ?? 0}deg)`,
            }}
          >
            <Icon className="h-full w-full" color={it.color} />
          </span>
        )
      })}
    </div>
  )
}
