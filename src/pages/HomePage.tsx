import { useEffect, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { featuredProjects, projectThumbs } from '../lib/projects'
import { ICON_FIT, TOOLBOX, type Tool } from '../lib/toolbox'
import './HomePage.css'

const BASE = import.meta.env.BASE_URL || '/'

const HERO_NOTES = [
  'Design should answer back.',
  'Make the interface listen.',
  'Every action deserves a reply.',
  'Good design gives back.',
  'Clarity in, clarity out.',
  'Make it simple. Then make it respond.',
  'A good UI talks back. Politely.',
]

function LegoBrick({ tool, index }: { tool: Tool; index: number }) {
  const fit = ICON_FIT[tool.icon] ?? { scale: 1 }

  return (
    <li
      className="lego-tool"
      title={tool.name}
      style={{ animationDelay: `${700 + index * 22}ms` }}
    >
      <span className="lego-tool-studs">
        <i /><i /><i /><i />
      </span>
      <span className="lego-tool-face">
        <img
          src={`${BASE}skill-icons/${tool.icon}`}
          alt=""
          width={24}
          height={24}
          loading="lazy"
          decoding="async"
          draggable={false}
          style={{
            transform: `translate(${fit.x ?? 0}%, ${fit.y ?? 0}%) scale(${fit.scale})`,
          }}
        />
        {tool.badge && <span className="lego-tool-badge">{tool.badge}</span>}
      </span>
    </li>
  )
}

const capabilities = [
  {
    title: 'Make complexity legible',
    desc: 'Information architecture, flows and interface systems that hold up under real operational pressure.',
    tone: 'marigold',
  },
  {
    title: 'Design for decisions',
    desc: 'Research, prototyping and testing at the moments people hesitate, compare or lose trust.',
    tone: 'blue',
  },
  {
    title: 'Ship with engineering',
    desc: 'Component libraries, complete states and close collaboration from first sketch to release.',
    tone: 'green',
  },
]

const experience = [
  { period: '2025\u2013Now', role: 'Senior UI/UX Designer', company: 'Invicta Pte Ltd' },
  { period: '2024\u201325', role: 'UI/UX Designer', company: 'Life Management Science Labs' },
  { period: '2023\u201324', role: 'Freelance UI/UX Designer', company: 'Skyleap, Inductiv + Incube' },
  { period: '2022\u201323', role: 'UI/UX Designer', company: 'Rara Digital Lab' },
  { period: '2021\u201322', role: 'Designer & Marketing Analyst', company: 'Smart Acre Media' },
]

export default function HomePage() {
  const location = useLocation()
  const [noteIndex, setNoteIndex] = useState(0)

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const id = window.setInterval(() => {
      setNoteIndex(index => (index + 1) % HERO_NOTES.length)
    }, 5000)
    return () => window.clearInterval(id)
  }, [])

  useEffect(() => {
    const obs = new IntersectionObserver(
      entries =>
        entries.forEach(entry => {
          if (entry.isIntersecting) entry.target.classList.add('revealed')
        }),
      { threshold: 0.12 },
    )
    document.querySelectorAll('.home .reveal').forEach(el => obs.observe(el))
    return () => obs.disconnect()
  }, [])

  return (
    <main id="main" className="home">
      <section className="hero" aria-labelledby="hero-title">
        <div className="hero-inner">
          <div className="hero-lead">
            <h1 id="hero-title" className="hero-name" aria-label="Dikshya BC.">
              <span className="hero-name-word" aria-hidden="true">Dikshya</span>{' '}
              <span className="hero-name-word hero-name-word--last" aria-hidden="true">
                BC<span className="hero-name-dot" />
              </span>
            </h1>

            <p className="hero-headline">
              <span className="hero-headline-line hero-headline-line--1">I like the parts</span>{' '}
              <span className="hero-headline-line hero-headline-line--2">that <em>don&rsquo;t fit</em></span>{' '}
              <span className="hero-headline-line hero-headline-line--3">neatly on a screen.</span>
            </p>
          </div>

          <figure className="hero-portrait">
            <img
              src={`${BASE}hero-character.webp`}
              alt="3D illustrated portrait of Dikshya BC holding a tablet and stylus"
              width={822}
              height={1180}
              loading="eager"
              decoding="async"
              draggable={false}
            />
            <figcaption className="hero-note">
              <span className="tape hero-note-tape" aria-hidden="true" />
              <span className="hero-note-text" key={noteIndex}>
                {HERO_NOTES[noteIndex]}
              </span>
              <span className="hero-note-thoughts" aria-hidden="true">
                <i /><i /><i />
              </span>
            </figcaption>
          </figure>

          <div className="hero-bottom">
            <p className="hero-intro">
              I&rsquo;m a product designer who turns messy, high-stakes problems into
              products that click. Five years across SaaS, fintech, healthcare and
              edtech, with the details to prove it.
            </p>

            <div className="hero-actions">
              <Link className="hero-cta" to="/work">
                <span>See selected work</span>
                <span className="hero-cta-arrow" aria-hidden="true">↗</span>
              </Link>
              <Link className="hero-contact" to="/contact">
                Or say hello <span aria-hidden="true">↗</span>
              </Link>
            </div>
          </div>

          <div
            className="hero-toolbox"
            role="img"
            aria-label={`The toolbox: ${TOOLBOX.map(tool => tool.name).join(', ')}.`}
          >
            <p className="hero-toolbox-label" aria-hidden="true">
              The toolbox <span>{TOOLBOX.length}</span>
              <span className="hero-toolbox-hint">swipe →</span>
            </p>
            <ul className="lego-tools" aria-hidden="true">
              {TOOLBOX.map((tool, index) => (
                <LegoBrick tool={tool} index={index} key={tool.name} />
              ))}
            </ul>
          </div>
        </div>

        <div className="hero-grain" aria-hidden="true" />
      </section>

      <div className="stud-rail" aria-hidden="true" />

      <section id="work" className="work-index lined-surface" aria-labelledby="work-title">
        <div className="work-index-inner">
          <header className="work-index-head">
            <p className="eyebrow reveal">
              <span className="section-num">01</span>
              Projects
            </p>
            <div className="work-index-head-row">
              <h2 id="work-title" className="work-index-title reveal">
                Selected <em>work</em>.
              </h2>
              <p className="work-index-intro reveal">
                Six products, six different puzzles. Here are the ones I&rsquo;m
                proudest of, from enterprise ops and healthcare to fintech,
                edtech and AI.
              </p>
            </div>
          </header>

          <ol className="work-rows">
            {featuredProjects.map((project, index) => (
              <li
                className="work-row-item reveal"
                key={project.id}
                style={{ transitionDelay: `${index * 55}ms` }}
              >
                <Link
                  className="work-row"
                  to={project.path}
                  state={{ backgroundLocation: location }}
                  aria-label={`${project.title}: ${project.blurb} ${project.outcome}.`}
                >
                  <span className="work-row-num" aria-hidden="true">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  <span className="work-row-thumb-wrap" aria-hidden="true">
                    <img
                      className="work-row-thumb"
                      src={`${BASE}project-cards/thumbs/${projectThumbs[project.id]}`}
                      alt=""
                      width={643}
                      height={900}
                      loading="lazy"
                      decoding="async"
                    />
                  </span>
                  <span className="work-row-main">
                    <span className="work-row-title">{project.title}</span>
                    <span className="work-row-blurb">{project.blurb}</span>
                  </span>
                  <span className="work-row-outcome">{project.outcome}</span>
                  <span className="work-row-arrow" aria-hidden="true">↗</span>
                </Link>
              </li>
            ))}
          </ol>

          <div className="work-index-foot reveal">
            <p>
              Aviation, travel and the side projects live on the full index.
            </p>
            <Link className="btn btn-outline" to="/work">
              All 09 case studies <span aria-hidden="true">↗</span>
            </Link>
          </div>
        </div>
      </section>

      <section id="approach" className="approach" aria-labelledby="approach-title">
        <div className="approach-inner">
          <header className="approach-head">
            <p className="approach-eyebrow reveal">
              <span className="approach-index">02</span>
              How I build
            </p>
            <div className="approach-head-row">
              <h2 id="approach-title" className="approach-title reveal">
                From messy to <em>shipped</em>.
              </h2>
              <div className="approach-head-side">
                <p className="approach-intro reveal">
                  Every project starts as a pile of parts. I sort them, find the
                  shape, and build something people can actually use.
                </p>
                <p className="approach-toolkit reveal">
                  {TOOLBOX.length} tools, from Figma to Git. All in the toy box above.
                </p>
              </div>
            </div>
          </header>

          <ol className="approach-bricks">
            {capabilities.map((capability, index) => (
              <li
                className={`approach-brick approach-brick--${capability.tone} reveal`}
                key={capability.title}
                style={{ transitionDelay: `${index * 80}ms` }}
              >
                <span className="approach-brick-studs" aria-hidden="true">
                  <i /><i /><i /><i />
                </span>
                <span className="approach-brick-num" aria-hidden="true">
                  0{index + 1}
                </span>
                <h3>{capability.title}</h3>
                <p>{capability.desc}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="note" aria-labelledby="note-title">
        <div className="note-bubble reveal">
          <span className="tape note-tape note-tape--left" aria-hidden="true" />
          <span className="tape note-tape note-tape--right" aria-hidden="true" />
          <span className="note-face" aria-hidden="true">
            <i /><i /><b />
          </span>
          <p className="note-kicker">A note from my desk</p>
          <blockquote id="note-title" className="note-quote">
            Make it clear.{' '}
            <br />
            <em>Make it click.</em>
          </blockquote>
          <p className="note-foot">That&rsquo;s the brief I keep coming back to.</p>
        </div>
      </section>

      <section id="about" className="home-about" aria-labelledby="about-title">
        <div className="home-about-inner">
          <div className="home-about-visual reveal">
            <figure className="home-about-photo">
              <span className="tape home-about-tape" aria-hidden="true" />
              <span className="home-about-studs" aria-hidden="true">
                <i /><i /><i /><i />
              </span>
              <img
                src={`${BASE}about-portrait.jpg`}
                alt="LEGO-style portrait of Dikshya BC in a black blazer, arms crossed"
                width={900}
                height={900}
                loading="lazy"
                decoding="async"
                draggable={false}
              />
              <span className="home-about-hi" aria-hidden="true">hi!</span>
            </figure>
            <p className="home-about-caption">Kathmandu, Nepal</p>
          </div>

          <div className="home-about-copy">
            <p className="eyebrow reveal">
              <span className="section-num">03</span>
              About
            </p>
            <h2 id="about-title" className="home-about-title reveal">
              Hi, I&rsquo;m <em>Dikshya</em>.
            </h2>
            <p className="home-about-lede reveal">
              A product designer in Kathmandu. I make complex products feel
              simple, then work closely with engineering to ship them properly.
            </p>
            <p className="home-about-note reveal">
              Outside work: trekking, painting, yoga, and losing board games to
              anyone who&rsquo;ll play.
            </p>

            <dl className="about-stats reveal">
              <div className="about-stat about-stat--marigold">
                <span className="about-stat-studs" aria-hidden="true"><i /><i /><i /><i /></span>
                <dt>Years designing</dt>
                <dd>05<sup>+</sup></dd>
              </div>
              <div className="about-stat about-stat--blue">
                <span className="about-stat-studs" aria-hidden="true"><i /><i /><i /><i /></span>
                <dt>Case studies</dt>
                <dd>09</dd>
              </div>
              <div className="about-stat about-stat--green">
                <span className="about-stat-studs" aria-hidden="true"><i /><i /><i /><i /></span>
                <dt>Industries</dt>
                <dd>06</dd>
              </div>
            </dl>

            <ul className="home-timeline reveal">
              {experience.map(item => (
                <li key={item.company}>
                  <span className="timeline-period">{item.period}</span>
                  <span className="timeline-role">{item.role}</span>
                  <span className="timeline-company">{item.company}</span>
                </li>
              ))}
            </ul>

            <div className="home-about-actions reveal">
              <Link className="btn btn-primary" to="/about">
                More about me <span aria-hidden="true">↗</span>
              </Link>
              <a
                className="btn btn-outline"
                href={`${BASE}Dikshya-BC-cv.pdf`}
                target="_blank"
                rel="noopener noreferrer"
              >
                Résumé <span aria-hidden="true">↗</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      <section id="passion" className="passion-peek" aria-labelledby="passion-title">
        <Link className="passion-peek-link" to="/case/passion">
          <div className="passion-peek-copy">
            <p className="passion-peek-kicker reveal">
              <span className="section-num">04</span>
              Side quest
            </p>
            <h2 id="passion-title" className="passion-peek-title reveal">
              Work made for <em>fun</em>.
            </h2>
            <p className="passion-peek-lede reveal">
              Posters, packaging and tiny Procreate films, made for the love of
              making. There&rsquo;s a whole pile of it in its own corner.
            </p>
            <span className="passion-peek-cta reveal">
              Peek at the passion projects <span aria-hidden="true">↗</span>
            </span>
          </div>

          <div className="passion-peek-stack" aria-hidden="true">
            <span className="tape passion-peek-tape" />
            <figure className="passion-peek-shot passion-peek-shot--back">
              <img
                src={`${BASE}passion-peek/pana.jpg`}
                alt=""
                width={315}
                height={560}
                loading="lazy"
                decoding="async"
              />
            </figure>
            <figure className="passion-peek-shot passion-peek-shot--mid">
              <img
                src={`${BASE}passion-peek/fuji.jpg`}
                alt=""
                width={395}
                height={560}
                loading="lazy"
                decoding="async"
              />
            </figure>
            <figure className="passion-peek-shot passion-peek-shot--front">
              <img
                src={`${BASE}passion-peek/croissant.jpg`}
                alt=""
                width={560}
                height={525}
                loading="lazy"
                decoding="async"
              />
              <figcaption className="passion-peek-hand">
                made for the fun of it
              </figcaption>
            </figure>
            <span className="passion-peek-note">a tiny glimpse</span>
          </div>
        </Link>
      </section>
    </main>
  )
}
