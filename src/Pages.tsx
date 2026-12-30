import { useState } from 'react'
import { Link } from 'react-router'
import { books, otherProjects, projects, writing } from './content'

type Entry = readonly [string, string, string?, string?, string?]
export function Rows({ items }: { items: readonly Entry[] }) {
  return (
    <ul className="rows">
      {items.map(([name, description, date, category, url]) => {
        const text = (
          <>
            <span>
              <strong>{name}</strong>
              <span className="block muted">{description}</span>
            </span>
            {date && (
              <small className="text-right muted">
                {date}
                <br />
                {category}
              </small>
            )}
          </>
        )
        return (
          <li key={name}>
            {url ? (
              <a className="row" href={url}>
                {text}
              </a>
            ) : (
              <div className="row">{text}</div>
            )}
          </li>
        )
      })}
    </ul>
  )
}

export function Cards({ home = false }: { home?: boolean }) {
  const [preview, setPreview] = useState<string>()
  return (
    <div className="cards grid sm:grid-cols-2">
      {projects.map(([name, slug, kind, desc, stack, color]) => (
        <article key={slug} id={slug} className="flex flex-col gap-3">
          <button
            className="shot"
            style={{
              background: `linear-gradient(135deg,white,${color} 48%,#0b1220)`,
            }}
            aria-label={`Preview ${name} artwork`}
            aria-pressed={preview === slug}
            onClick={() => setPreview(preview === slug ? undefined : slug)}
          >
            <img loading="lazy" src={`/${slug}.jpg`} alt="" />
          </button>
          <div className="flex justify-between items-baseline">
            <strong className="text-lg">{name}</strong>
            <small>sample</small>
          </div>
          <p className="text-xs">{kind}</p>
          <p className="text-sm grow">{desc}</p>
          <div className="tags flex flex-wrap gap-2 items-center mt-4">
            {stack.split(' · ').map((t) => (
              <span key={t}>{t}</span>
            ))}
            {home && (
              <Link
                className="ml-auto"
                aria-label={`View ${name} on projects`}
                to={`/projects#${slug}`}
              >
                ↗
              </Link>
            )}
          </div>
        </article>
      ))}
    </div>
  )
}

export function Projects() {
  const [filter, setFilter] = useState('all')
  return (
    <div className="page">
      <h1>projects</h1>
      <p>client work, developer tools, and experiments.</p>
      <div className="filters">
        {['all', 'client work', 'developer tools'].map((f) => (
          <button
            key={f}
            aria-pressed={filter === f}
            onClick={() => setFilter(f)}
          >
            {f}
          </button>
        ))}
      </div>
      {filter === 'client work' ? (
        <p>No client projects listed yet.</p>
      ) : (
        <>
          <h2>
            featured <small>/ 03</small>
          </h2>
          <Cards />
          <h2>
            more projects <small>/ 03</small>
          </h2>
          <Rows items={otherProjects} />
        </>
      )}
    </div>
  )
}

export function Writing() {
  const [query, setQuery] = useState('')
  const results = writing.filter((item) =>
    item.join(' ').toLowerCase().includes(query.toLowerCase().trim()),
  )
  return (
    <div className="page">
      <h1>writing</h1>
      <p>
        technical notes, learning in public, and what I pick up while building.
      </p>
      <div className="flex flex-col gap-3 sm:flex-row sm:justify-between sm:items-center my-5">
        <small>selected entries</small>
        <input
          type="search"
          aria-label="Search writing"
          placeholder="search writing…"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
      </div>
      {results.length ? (
        <Rows items={results} />
      ) : (
        <p role="status">No matching entries.</p>
      )}
    </div>
  )
}

export function Books() {
  return (
    <div className="page">
      <h1>books</h1>
      <p>what I’m reading and what’s on my finished shelf.</p>
      <h2>on my desk</h2>
      <small>currently reading · Atomic Habits</small>
      <div className="shelf flex items-end gap-2">
        {books.map(([title, author, color]) => (
          <div key={title} style={{ backgroundColor: color }}>
            {title}
            <span className="block mt-2 text-[10px]">{author}</span>
          </div>
        ))}
      </div>
      <h2>
        finished <small>/ 03</small>
      </h2>
      <Rows items={books.map(([title, author]) => [title, author])} />
    </div>
  )
}
