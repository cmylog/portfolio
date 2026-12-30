import { useRef, useState } from 'react'

function Sticker({ label }: { label: string }) {
  const drag = useRef<{ x: number; y: number; left: number; top: number }>(null)
  const [position, move] = useState({ x: 0, y: 0 })
  return (
    <button
      style={{ translate: `${position.x}px ${position.y}px` }}
      onPointerDown={(e) => {
        const el = e.currentTarget
        el.setPointerCapture(e.pointerId)
        drag.current = {
          x: e.clientX,
          y: e.clientY,
          left: position.x,
          top: position.y,
        }
      }}
      onPointerMove={(e) => {
        const start = drag.current
        if (!start) return
        const el = e.currentTarget,
          box = el.parentElement!
        move({
          x: Math.max(
            -el.offsetLeft,
            Math.min(
              box.clientWidth - el.offsetWidth - el.offsetLeft,
              start.left + e.clientX - start.x,
            ),
          ),
          y: Math.max(
            -el.offsetTop,
            Math.min(
              box.clientHeight - el.offsetHeight - el.offsetTop,
              start.top + e.clientY - start.y,
            ),
          ),
        })
      }}
      onLostPointerCapture={() => (drag.current = null)}
      onClick={(e) =>
        e.currentTarget.animate(
          [{ scale: 1 }, { scale: 1.2, rotate: '15deg' }, { scale: 1 }],
          { duration: 300 },
        )
      }
    >
      {label}
    </button>
  )
}
type ThemeProps = { dark: boolean; setDark: (dark: boolean) => void }

function FaceOff({ dark, setDark }: ThemeProps) {
  return (
    <fieldset className="face-off">
      <legend>whose side are you on?</legend>
      <div className="duel">
        <img
          src="/face-off.webp"
          alt="L and Kira facing each other"
          width="1492"
          height="605"
          loading="lazy"
        />
        <svg aria-hidden="true" viewBox="0 0 48 52">
          <path fill="#805c3e" d="M23 17Q24 9 18 3L22 1Q27 8 25 17Z" />
          <path fill="#899351" d="M25 12Q26 1 40 3Q38 12 25 12" />
          <path fill="#b31d25" d="M24 16C-2 4-3 34 12 48Q16 52 24 49Q32 52 36 48C51 32 49 4 24 16" />
          <path fill="#ed4941" d="M23 17Q15 29 21 48C8 49-3 5 23 17" />
          <path fill="#fff2cd" d="M9 29Q8 19 16 19Q11 22 9 29" />
        </svg>
        <button aria-pressed={!dark} onClick={() => setDark(false)}>
          <span>L · light mode</span>
        </button>
        <button aria-pressed={dark} onClick={() => setDark(true)}>
          <span>Kira · dark mode</span>
        </button>
      </div>
    </fieldset>
  )
}

export default function Desk({ dark, setDark }: ThemeProps) {
  const [reset, setReset] = useState(0)
  return (
    <footer>
      <div className="desk">
        <small className="flex flex-wrap justify-between gap-2">
          stuff on my desk, roughly
          <button onClick={() => setReset(reset + 1)}>
            drag it, click it, <u>tidy up</u>
          </button>
        </small>
        <div
          key={reset}
          className="relative flex flex-wrap justify-around items-center gap-5 py-7"
        >
          {['⌨', 'TypeScript', 'Go', 'Deep Work', '☕︎', 'PostgreSQL'].map((label) => (
            <Sticker key={label} label={label} />
          ))}
        </div>
      </div>
      <FaceOff dark={dark} setDark={setDark} />
      <small className="flex justify-between gap-3 mt-5">
        <span>© 2026 b-log · ethiopia · eat</span>
        <a href="#top">back to top ↑</a>
      </small>
    </footer>
  )
}
