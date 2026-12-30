import { useEffect, useState } from 'react'
import { useMatch } from 'react-router'

const clock = new Intl.DateTimeFormat('en-GB', {
  timeZone: 'Africa/Addis_Ababa',
  hour: '2-digit',
  minute: '2-digit',
})

function AddisTime() {
  const [now, setNow] = useState(() => new Date())
  useEffect(() => {
    const timer = setInterval(() => setNow(new Date()), 10000)
    return () => clearInterval(timer)
  }, [])
  return <time dateTime={now.toISOString()}>{clock.format(now)} EAT</time>
}

const rounds = [
  ['abol', 'You scrolled all the way down here for a cup of imaginary coffee.'],
  ['tona', 'You felt absolutely nothing and still came back for seconds.'],
  ['bereka', 'Three cups. Be honest, is this the first thing you’ve finished today?'],
] as const

function CoffeeBreak() {
  const [cup, setCup] = useState(0)
  const round = rounds[cup - 1]
  return (
    <div className="buna">
      <small className="flex justify-between">
        <span>addis ababa · ethiopia</span>
        <AddisTime />
      </small>
      <div className="flex items-center gap-4 sm:gap-8">
        <svg className="sini" viewBox="0 0 150 135" aria-hidden="true">
          <g stroke="#432d21" strokeWidth="2.5" fill="#fff7e6">
            <ellipse cx="75" cy="108" rx="69" ry="19" />
            <ellipse cx="75" cy="106" rx="54" ry="12" stroke="#a44830" />
            <path d="M24 55Q25 112 75 112T126 55Z" />
            <path d="M27 72Q75 94 123 72M29 79Q75 100 121 79" stroke="#54816a" fill="none" />
            <path d="M35 90Q75 106 115 90" stroke="#a44830" fill="none" />
            <ellipse cx="75" cy="55" rx="51" ry="14" />
          </g>
          {round && (
            <g key={cup}>
              <ellipse cx="75" cy="57" rx="45" ry="10" fill={['#321a10','#57311b','#744125'][cup-1]} />
              <path d="M39 58Q43 53 62 53" fill="none" stroke="#dcac79" strokeWidth="2" />
              <path className="steam" d="M56 40C69 27 44 23 57 14M76 40C93 23 61 19 77 4M95 40C108 28 83 24 96 15" stroke="currentColor" strokeWidth="2.5" fill="none" strokeLinecap="round" />
            </g>
          )}
        </svg>
        <div className="grow">
          <h2>buna break</h2>
          <div aria-live="polite" aria-atomic="true">
            <small>{round ? `${round[0]} · ${cup} / 3` : 'ethiopian coffee · three rounds'}</small>
            <p>{round?.[1] ?? 'Pull up a chair. I saved you a cup.'}</p>
          </div>
          <button onClick={() => setCup((cup + 1) % (rounds.length + 1))}>
            {['pour a cup', 'pour the second', 'pour the last', 'start over'][cup]} ↻
          </button>
        </div>
      </div>
    </div>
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

export default function Footer({ dark, setDark }: ThemeProps) {
  const home = useMatch('/')
  return (
    <footer>
      {home && <CoffeeBreak />}
      <FaceOff dark={dark} setDark={setDark} />
      <small className="flex justify-between gap-3 mt-5">
        <span>© 2026 b-log · ethiopia · eat</span>
        <a href="#top">back to top ↑</a>
      </small>
    </footer>
  )
}
