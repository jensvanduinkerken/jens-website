import { useState } from 'react'
import { projects } from '../data/projects'

const variantClass = {
  'wide-accent': 'card--wide card--accent',
  'narrow-tilt-r': 'card--narrow card--tilt-r',
  'narrow-tilt-l': 'card--narrow card--tilt-l',
  'wide-dark': 'card--wide card--dark card--offset',
  'full': 'card--full',
  'full-dark': 'card--full card--dark',
}

// voorproefje van de knop-game: elke klik is één punt
function RedButton() {
  const [points, setPoints] = useState(0)
  return (
    <div className="card__media card__media--button">
      <button type="button" className="red-button" onClick={() => setPoints(p => p + 1)} aria-label="Druk op de rode knop"></button>
      <span className="red-button__score mono" aria-live="polite">{points} {points === 1 ? 'punt' : 'punten'}</span>
    </div>
  )
}

function Media({ media }) {
  if (media.image) {
    return <div className="card__media"><img src={media.image} alt="" /></div>
  }
  if (media.blue) return <div className="card__media card__media--blue">{media.blue}</div>
  if (media.belt) return <div className="card__media card__media--belt">{media.belt}</div>
  if (media.button) return <RedButton />
  if (media.coaster) {
    return (
      <div className="card__media card__media--coaster">
        <div className="coaster">
          <span className="coaster__text">{media.coaster}</span>
          <svg className="coaster__tally" viewBox="0 0 74 22" aria-hidden="true">
            {[2, 7, 12, 17].map(x => <line key={x} x1={x} y1="3" x2={x} y2="19" />)}
            <line x1="0" y1="15" x2="19" y2="7" />
            {[28, 33, 38].map(x => <line key={x} x1={x} y1="3" x2={x} y2="19" />)}
          </svg>
        </div>
      </div>
    )
  }
  if (media.plate) {
    return (
      <div className="card__media card__media--plate">
        <div className="plate"><span className="plate__eu mono">NL</span><span className="plate__text">{media.plate}</span></div>
      </div>
    )
  }
  return <div className="card__media">{media.label}</div>
}

function Links({ links }) {
  if (links.length === 0) return null
  return (
    <div className="card__links">
      {links.map(l => (
        <a key={l.href} href={l.href} className="card__link" {...(l.href.startsWith('/') ? {} : { target: '_blank', rel: 'noopener noreferrer' })}>
          {l.label}<span className="arr">→</span>
        </a>
      ))}
    </div>
  )
}

function ProjectCard({ project, index }) {
  const { variant, type, year, badge, title, text, media, list, tags, links } = project
  const chips = tags.length > 0 && (
    <div className="chips">{tags.map(t => <span key={t} className="chip">{t}</span>)}</div>
  )

  return (
    <article className={`card ${variantClass[variant]} reveal`}>
      <div className="card__meta mono">
        <span>{String(index + 1).padStart(2, '0')} — {type}</span>
        {badge ? <span className="card__badge">{badge}</span> : <span>{year}</span>}
      </div>
      {media && <Media media={media} />}
      <h3 className="card__title">{title}</h3>
      <p className="card__text">{text}</p>
      {list && (
        <ul className="card__list">
          {list.map(item => (
            <li key={item.what}>
              <span className="card__list-name mono">{item.name}</span>
              <span>{item.what}</span>
            </li>
          ))}
        </ul>
      )}
      {chips && links.length > 0 ? (
        <div className="card__foot">{chips}<Links links={links} /></div>
      ) : (
        <>{chips}<Links links={links} /></>
      )}
    </article>
  )
}

export default function Work() {
  return (
    <section id="werk" className="work container">
      <div className="section-head">
        <h2 className="section-title">Dingen die ik<br />gebouwd heb</h2>
        <div className="section-meta mono">( {String(projects.length).padStart(2, '0')} projecten )</div>
      </div>

      <div className="work__grid">
        {projects.map((p, i) => <ProjectCard key={p.id} project={p} index={i} />)}
      </div>
    </section>
  )
}
