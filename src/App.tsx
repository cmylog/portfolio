import { useEffect, useState } from 'react'
import {
  BrowserRouter,
  Link,
  NavLink,
  Route,
  Routes,
  useLocation,
} from 'react-router'
import { Clock3, Crosshair, Moon, Sun, Volume2, VolumeX } from 'lucide-react'
import { achievements, calendar, prs, skills, writing } from './content'
import { Books, Cards, Projects, Rows, Writing } from './Pages'
import Footer from './Footer'

type ThemeProps = { dark: boolean; setDark: (dark: boolean) => void }

function Header({ dark, setDark }: ThemeProps) {
  const { pathname, hash } = useLocation()
  const [sound, setSound] = useState(false)
  useEffect(() => {
    document.title =
      pathname === '/' ? 'b-log' : `${pathname.slice(1)} — b-log`
    const section = document.getElementById(hash.slice(1))
    if (section) section.scrollIntoView()
    else window.scrollTo(0, 0)
  }, [pathname, hash])
  useEffect(() => {
    if (!sound || !window.AudioContext) return
    const audio = new AudioContext()
    function click(e: MouseEvent) {
      if (!(e.target instanceof Element) || !e.target.closest('button,a'))
        return
      const wave = audio.createOscillator(),
        volume = audio.createGain()
      wave.frequency.value = 640
      volume.gain.value = 0.04
      volume.gain.exponentialRampToValueAtTime(
        0.0001,
        audio.currentTime + 0.065,
      )
      wave.connect(volume).connect(audio.destination)
      wave.start()
      wave.stop(audio.currentTime + 0.07)
    }
    document.addEventListener('click', click)
    return () => {
      document.removeEventListener('click', click)
      void audio.close()
    }
  }, [sound])
  return (
    <nav className="flex items-center">
      <Link to="/" aria-label="b-log home" className="logo mr-auto">
        b-log
      </Link>
      <Link className="hidden sm:inline" to="/#about">
        about
      </Link>
      {['projects', 'writing', 'books'].map((page) => (
        <NavLink key={page} to={`/${page}`}>
          {page}
        </NavLink>
      ))}
      <button
        className="audio"
        aria-label="Click sounds"
        aria-pressed={sound}
        onClick={() => setSound(!sound)}
      >
        {sound ? <Volume2 /> : <VolumeX />}
      </button>
      <button
        aria-label="Dark mode"
        aria-pressed={dark}
        onClick={() => setDark(!dark)}
      >
        {dark ? <Moon /> : <Sun />}
      </button>
    </nav>
  )
}

function Profile() {
  return (
    <>
      <div className="banner">
        <img src="/l-banner.webp" alt="L from Death Note" />
      </div>
      <div className="profile">
        <div className="identity flex items-end">
          <div className="portrait">
            <img src="/thorfinn.jpg" alt="Thorfinn from Vinland Saga" />
          </div>
          <div className="shrink-0">
            <h1>b-log</h1>
            <small>backend engineer</small>
          </div>
          <div className="stickers flex flex-wrap gap-1 sm:ml-auto">
            {['TS', 'Go', 'PostgreSQL', 'Echo', 'Node.js', 'Redis'].map((tech) => (
              <span key={tech}>{tech}</span>
            ))}
          </div>
        </div>
        <div className="meta grid sm:grid-cols-2 gap-3">
          <span>
            <Clock3 />
            eat · utc+03:00
          </span>
          <span>
            <Crosshair />
            addis ababa · ethiopia
          </span>
        </div>
        <div className="pills">
          <a href="https://github.com/cmylog">◉ github</a>
          <a href="https://x.com/BelemaGr" aria-label="X">
            𝕏
          </a>
          <a href="https://linkedin.com/in/belemagirma">in linkedin</a>
          <a href="/resume.pdf">▤ résumé</a>
          <a href="#contact">◌ ask me anything</a>
        </div>
      </div>
    </>
  )
}

function Activity() {
  const levels: Record<string, number> = calendar.days
  const colors = ['var(--shade)', '#c7ddc0', '#9cc999', '#64a86d', '#35734a']
  const start = Date.UTC(2025, 11, 28)
  return (
    <div className="calendar">
      <small>{calendar.title}</small>
      <svg viewBox="0 0 644 111" role="img" aria-label={calendar.title}>
        {'Jan Feb Mar Apr May Jun Jul Aug Sep Oct Nov Dec'
          .split(' ')
          .map((name, i) => (
            <text
              key={name}
              x={
                6 + 12 * Math.floor((Date.UTC(2026, i, 1) - start) / 604800000)
              }
              y="11"
            >
              {name}
            </text>
          ))}
        {Array.from({ length: 365 }, (_, i) => {
          const date = new Date(Date.UTC(2026, 0, i + 1))
            .toISOString()
            .slice(0, 10)
          return (
            <rect
              key={date}
              x={6 + Math.floor((i + 4) / 7) * 12}
              y={20 + ((i + 4) % 7) * 12}
              width="9"
              height="9"
              rx="2"
              fill={colors[levels[date] ?? 0]}
            >
              <title>{date}</title>
            </rect>
          )
        })}
      </svg>
      <small className="flex justify-between">
        <a href="https://github.com/cmylog">@cmylog on github ›</a>
        <span>
          less{' '}
          {colors.map((c) => (
            <i key={c} style={{ background: c }} />
          ))}{' '}
          more
        </span>
      </small>
    </div>
  )
}

function Contact() {
  const email = 'belemagirma31@gmail.com'
  const [stamp, setStamp] = useState('✦ ADDIS ABABA')
  const [note, setNote] = useState('')
  return (
    <section id="contact">
      <h2>say hi</h2>
      <p>
        I’m open to freelance projects, collaborations, and talking through a
        new product. Email me at{' '}
        <a href={`mailto:${email}`}>
          <strong>{email}</strong>
        </a>{' '}
        or write me a postcard.
      </p>
      <div className="stamps flex gap-2 flex-wrap">
        {['✦ WEB', '➜ SHIP', '⌘ CODE', '☕ HELLO', '◎ ADDIS'].map((s) => (
          <button
            key={s}
            aria-pressed={stamp === s}
            onClick={() => setStamp(s)}
          >
            {s}
          </button>
        ))}
      </div>
      <form
        className="postcard grid sm:grid-cols-[1.2fr_1fr]"
        onSubmit={(e) => {
          e.preventDefault()
          window.location.href = `mailto:${email}?subject=${encodeURIComponent(`Postcard · ${stamp}`)}&body=${encodeURIComponent(note.trim())}`
        }}
      >
        <textarea
          aria-label="Your postcard"
          placeholder="a note for b-log…"
          required
          maxLength={700}
          value={note}
          onChange={(e) => setNote(e.target.value)}
        />
        <div>
          <span className="stamp">{stamp}</span>to: b-log
          <br />
          addis ababa, ethiopia
          <br />
          <button title="Open your email app" disabled={!note.trim()}>
            send postcard ↗
          </button>
        </div>
      </form>
    </section>
  )
}

function Home() {
  return (
    <>
      <Profile />
      <section id="about">
        <h2>about</h2>
        <ul className="list-disc pl-5 space-y-3">
          <li>
            I’m a <strong>backend engineer</strong> based in Addis Ababa. I work
            on what happens behind the scenes when people use an app.
          </li>
          <li>
            I care about the little things people count on, like finding their
            draft right where they left it or knowing they won’t be charged
            twice if they tap “pay” again.
          </li>
          <li>
            I also <Link to="/writing"><strong>write about what I learn</strong></Link>.
            Trying to explain something in plain language usually shows me
            what I still need to figure out.
          </li>
        </ul>
      </section>
      <section>
        <h2>skills</h2>
        <dl className="grid gap-4">
          {Object.entries(skills).map(([group, tools]) => (
            <div key={group} className="grid gap-2 sm:grid-cols-[7rem_1fr]">
              <dt className="muted text-sm sm:pt-1">{group}</dt>
              <dd className="pills">
                {tools.map((tool) => <span key={tool}>{tool}</span>)}
              </dd>
            </div>
          ))}
        </dl>
      </section>
      <section>
        <h2>currently building</h2>
        <Cards home />
        <Link className="more" to="/projects">
          all projects ›
        </Link>
      </section>
      <section>
        <h2>github activity</h2>
        <Activity />
      </section>
      <section>
        <h2>open source</h2>
        <small>66 public pull requests merged</small>
        <small className="block my-4">
          recent contributions · pre-rich-hub
        </small>
        <Rows
          items={prs.map(([title, repo, id, date]) => [
            title,
            `pre-rich-hub/${repo} #${id}`,
            date,
            '',
            `https://github.com/pre-rich-hub/${repo}/pull/${id}`,
          ])}
        />
        <a
          className="more"
          href="https://github.com/pulls?q=is%3Apr+is%3Amerged+author%3ABelema7"
        >
          show all 66 ›
        </a>
      </section>
      <section>
        <h2>achievements</h2>
        <Rows items={achievements} />
      </section>
      <section>
        <h2>writing</h2>
        <Rows items={writing.slice(0, 2)} />
        <Link className="more" to="/writing">
          all writing ›
        </Link>
      </section>
      <Contact />
    </>
  )
}

export default function App() {
  const [dark, setDark] = useState(
    () => localStorage.getItem('theme') === 'dark',
  )
  useEffect(() => {
    document.documentElement.classList.toggle('dark', dark)
    localStorage.setItem('theme', dark ? 'dark' : 'light')
  }, [dark])

  return (
    <BrowserRouter>
      <div id="top" className="frame mx-auto min-h-screen">
        <Header dark={dark} setDark={setDark} />
        <main>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/projects" element={<Projects />} />
            <Route path="/writing" element={<Writing />} />
            <Route path="/books" element={<Books />} />
            <Route
              path="*"
              element={
                <div className="page">
                  <h1>page not found</h1>
                  <Link to="/">back home</Link>
                </div>
              }
            />
          </Routes>
        </main>
        <Footer dark={dark} setDark={setDark} />
      </div>
    </BrowserRouter>
  )
}
