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
export default function Desk() {
  const [reset, setReset] = useState(0)
  return (
    <footer>
      <p className="text-center">
        you made it to the bottom. go build something :)
      </p>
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
      <small className="flex justify-between gap-3 mt-5">
        <span>© 2026 b-log · ethiopia · eat</span>
        <a href="#top">back to top ↑</a>
      </small>
    </footer>
  )
}
