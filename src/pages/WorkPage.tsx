import { useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { projects } from '../lib/projects'
import './WorkPage.css'

const BASE = import.meta.env.BASE_URL || '/'


export default function WorkPage() {
  const location = useLocation()

  useEffect(() => {
    window.scrollTo(0, 0)
    const obs = new IntersectionObserver(
      entries => entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('revealed') }),
      { threshold: 0.08 }
    )
    document.querySelectorAll('.reveal').forEach(el => obs.observe(el))
    return () => obs.disconnect()
  }, [])

  return (
    <main id="main" className="work-main lined-surface">
      <header className="work-header">
        <p className="eyebrow">Portfolio · 2022–2026</p>
        <h1 className="display work-title">Selected <em>work</em>.</h1>
        <div className="work-head-row">
          <p className="work-intro">
            Nine projects across enterprise, fintech, healthcare, aviation,
            travel and edtech, including the AI-assisted workflow I use to
            design and build them. Each case study focuses on the decisions
            that changed the outcome, not the process theatre around them.
          </p>
          <dl className="work-stats">
            <div><dt>Projects</dt><dd>{String(projects.length).padStart(2, '0')}</dd></div>
            <div><dt>Industries</dt><dd>06</dd></div>
            <div><dt>Experience</dt><dd>5+ yrs</dd></div>
          </dl>
        </div>
      </header>

      <section className="work-grid-wrap" aria-label="Projects">
        <div className="work-grid">
          {projects.map((p, i) => (
            <Link
              to={p.path}
              state={{ backgroundLocation: location }}
              className="project-card reveal"
              key={p.id}
              id={p.id}
              style={{ transitionDelay: `${Math.min(i, 5) * 70}ms` }}
            >
              <div className="project-media">
                <img
                  src={BASE + 'project-cards/' + p.card}
                  alt={`${p.title} project cover`}
                  loading={i < 3 ? 'eager' : 'lazy'}
                />
                <span className="project-overlay" aria-hidden="true">
                  <span className="project-overlay-pill">View case study</span>
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </main>
  )
}
