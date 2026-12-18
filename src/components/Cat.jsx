import { useEffect, useState } from 'react'
import { motion, useAnimationControls, useReducedMotion } from 'motion/react'

// One lightweight SVG cat used everywhere on the site.
// expression: happy | sleepy | curious | blinking | surprised | open
const C = {
  ink: '#51433D',
  fur: '#F7DDBF',
  furDark: '#E6B98C',
  belly: '#FFF7EC',
  blush: '#F2B3C3',
  nose: '#E48CA3',
  inner: '#F5C6D2',
  whisker: '#BBA7A0',
}

const line = { stroke: C.ink, strokeWidth: 3.6, strokeLinecap: 'round', strokeLinejoin: 'round', fill: 'none' }

function Eyes({ expression }) {
  switch (expression) {
    case 'happy':
      return (
        <g {...line}>
          <path d="M70 95 q9 -11 18 0" />
          <path d="M112 95 q9 -11 18 0" />
        </g>
      )
    case 'sleepy':
      return (
        <g {...line}>
          <path d="M70 91 q9 9 18 0" />
          <path d="M112 91 q9 9 18 0" />
        </g>
      )
    case 'blinking':
      return (
        <g {...line}>
          <path d="M71 93 h16" />
          <path d="M113 93 h16" />
        </g>
      )
    case 'curious':
      return (
        <g>
          <circle cx="79" cy="92" r="8.5" fill={C.ink} />
          <circle cx="82" cy="89" r="3" fill="#fff" />
          <circle cx="121" cy="92" r="6.5" fill={C.ink} />
          <circle cx="123.5" cy="89.5" r="2.3" fill="#fff" />
          <path d="M111 76 q10 -7 20 -2" {...line} strokeWidth="3" />
        </g>
      )
    case 'surprised':
      return (
        <g>
          <circle cx="79" cy="92" r="11" fill="#fff" stroke={C.ink} strokeWidth="3" />
          <circle cx="79" cy="92" r="4.6" fill={C.ink} />
          <circle cx="121" cy="92" r="11" fill="#fff" stroke={C.ink} strokeWidth="3" />
          <circle cx="121" cy="92" r="4.6" fill={C.ink} />
          <path d="M67 72 q12 -8 24 0" {...line} strokeWidth="3" />
          <path d="M109 72 q12 -8 24 0" {...line} strokeWidth="3" />
        </g>
      )
    default: // 'open'
      return (
        <g>
          <circle cx="79" cy="92" r="7.5" fill={C.ink} />
          <circle cx="81.6" cy="89.4" r="2.6" fill="#fff" />
          <circle cx="121" cy="92" r="7.5" fill={C.ink} />
          <circle cx="123.6" cy="89.4" r="2.6" fill="#fff" />
        </g>
      )
  }
}

function Mouth({ expression }) {
  switch (expression) {
    case 'sleepy':
      return <path d="M95 111 q5 3.5 10 0" {...line} strokeWidth="3" />
    case 'curious':
      return <path d="M100 107 q-2.5 5 -6 3 M100 107 q2.5 5 6 3" {...line} strokeWidth="3" />
    case 'surprised':
      return <ellipse cx="100" cy="115" rx="4.5" ry="6" fill="#B96A7D" />
    default:
      return <path d="M100 107 q-3.5 7 -10 3.5 M100 107 q3.5 7 10 3.5" {...line} strokeWidth="3" />
  }
}

export default function Cat({
  expression = 'happy',
  className = '',
  onHeadClick,
  onBodyClick,
  headPulse = 0,
  autoBlink = false,
  label = 'A cute cartoon cat',
}) {
  const reduced = useReducedMotion()
  const controls = useAnimationControls()
  const [blink, setBlink] = useState(false)
  const interactive = Boolean(onHeadClick || onBodyClick)

  // occasional blink (only for open-eyed expressions)
  useEffect(() => {
    if (!autoBlink || reduced) return
    let t1, t2
    const loop = () => {
      t1 = setTimeout(() => {
        setBlink(true)
        t2 = setTimeout(() => {
          setBlink(false)
          loop()
        }, 150)
      }, 2400 + Math.random() * 2800)
    }
    loop()
    return () => {
      clearTimeout(t1)
      clearTimeout(t2)
    }
  }, [autoBlink, reduced])

  // head posture follows the mood
  useEffect(() => {
    controls.start({
      rotate: expression === 'curious' ? 7 : 0,
      y: expression === 'sleepy' ? 4 : 0,
      transition: { type: 'spring', stiffness: 180, damping: 14 },
    })
  }, [expression, controls])

  // head-pat wiggle
  useEffect(() => {
    if (!headPulse) return
    controls.start({
      rotate: [0, -9, 9, -5, 0],
      y: [0, -8, 0, -3, 0],
      transition: { duration: 0.7, ease: 'easeInOut' },
    })
  }, [headPulse, controls])

  const shown = blink && (expression === 'open' || expression === 'curious') ? 'blinking' : expression

  const keyActivate = (fn) => (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault()
      e.stopPropagation()
      fn?.()
    }
  }

  const bodyProps = onBodyClick
    ? {
        role: 'button',
        tabIndex: 0,
        'aria-label': "Change the cat's mood",
        onClick: onBodyClick,
        onKeyDown: keyActivate(onBodyClick),
        style: { cursor: 'pointer' },
      }
    : {}
  const headProps = onHeadClick
    ? {
        role: 'button',
        tabIndex: 0,
        'aria-label': "Pat the cat's head",
        onClick: (e) => {
          e.stopPropagation()
          onHeadClick()
        },
        onKeyDown: keyActivate(onHeadClick),
        style: { cursor: 'pointer', originX: 0.5, originY: 0.95 },
      }
    : { style: { originX: 0.5, originY: 0.95 } }

  return (
    <svg
      viewBox="0 0 200 200"
      className={className}
      role={interactive ? 'group' : 'img'}
      aria-label={label || undefined}
      aria-hidden={label ? undefined : true}
      style={{ overflow: 'visible' }}
    >
      {/* soft ground shadow */}
      <ellipse cx="100" cy="194" rx="58" ry="6" fill="#51433D" opacity=".08" />

      <g {...bodyProps}>
        {/* tail */}
        <g className="cat-tail">
          <path d="M140 184 Q186 190 180 146 Q178 128 164 132" fill="none" stroke={C.fur} strokeWidth="15" strokeLinecap="round" />
          <path d="M172 140 q8 6 6 14" fill="none" stroke={C.furDark} strokeWidth="5" strokeLinecap="round" opacity=".7" />
        </g>

        {/* body */}
        <path d="M52 190 Q44 142 74 128 Q100 118 126 128 Q156 142 148 190 Z" fill={C.fur} stroke={C.fur} strokeWidth="4" strokeLinejoin="round" />
        <ellipse cx="100" cy="166" rx="25" ry="23" fill={C.belly} />
        <g stroke={C.furDark} strokeWidth="3.5" strokeLinecap="round" opacity=".8">
          <path d="M57 158 h10" />
          <path d="M55 171 h10" />
          <path d="M143 158 h-10" />
          <path d="M145 171 h-10" />
        </g>
        {/* paws */}
        <ellipse cx="82" cy="189" rx="14" ry="9" fill={C.fur} />
        <ellipse cx="118" cy="189" rx="14" ry="9" fill={C.fur} />
        <g stroke={C.furDark} strokeWidth="2.4" strokeLinecap="round">
          <path d="M78 187 v5 M85 187 v5" />
          <path d="M114 187 v5 M121 187 v5" />
        </g>
      </g>

      {/* head */}
      <motion.g animate={controls} {...headProps}>
        <path d="M56 72 L58 26 L93 51 Z" fill={C.fur} stroke={C.fur} strokeWidth="7" strokeLinejoin="round" />
        <path d="M65 62 L66 40 L82 52 Z" fill={C.inner} stroke={C.inner} strokeWidth="3" strokeLinejoin="round" />
        <g className="cat-ear">
          <path d="M144 72 L142 26 L107 51 Z" fill={C.fur} stroke={C.fur} strokeWidth="7" strokeLinejoin="round" />
          <path d="M135 62 L134 40 L118 52 Z" fill={C.inner} stroke={C.inner} strokeWidth="3" strokeLinejoin="round" />
        </g>
        <ellipse cx="100" cy="92" rx="52" ry="45" fill={C.fur} />
        <g stroke={C.furDark} strokeWidth="3.5" strokeLinecap="round" opacity=".85">
          <path d="M100 50 v10" />
          <path d="M89 52 l2 8" />
          <path d="M111 52 l-2 8" />
        </g>
        <circle cx="61" cy="105" r="7.5" fill={C.blush} opacity={expression === 'surprised' ? 0.85 : 0.6} />
        <circle cx="139" cy="105" r="7.5" fill={C.blush} opacity={expression === 'surprised' ? 0.85 : 0.6} />
        <Eyes expression={shown} />
        <path d="M94.5 100.5 Q100 98 105.5 100.5 Q104.5 104.5 100 107 Q95.5 104.5 94.5 100.5Z" fill={C.nose} stroke={C.nose} strokeWidth="1.5" strokeLinejoin="round" />
        <Mouth expression={shown} />
        <g stroke={C.whisker} strokeWidth="2" strokeLinecap="round">
          <path d="M56 100 l-22 -4" />
          <path d="M56 107 l-22 5" />
          <path d="M144 100 l22 -4" />
          <path d="M144 107 l22 5" />
        </g>
      </motion.g>

      {expression === 'sleepy' && (
        <g className="cat-zzz" fill="#8B7A75" fontFamily="Caveat, cursive" fontWeight="700">
          <text x="150" y="44" fontSize="24">z</text>
          <text x="164" y="26" fontSize="18">z</text>
        </g>
      )}
    </svg>
  )
}
