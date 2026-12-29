import { useEffect, useRef, useState } from 'react'
import { profile, projects, experience, skills } from './content.js'

function ThemeToggle() {
  const [theme, setTheme] = useState(document.documentElement.dataset.theme || 'light')
  useEffect(() => {
    document.documentElement.dataset.theme = theme
    try { localStorage.setItem('theme', theme) } catch { /* ignore */ }
  }, [theme])
  return (
    <button
      className="icon-btn"
      onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
      aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
    >
      {theme === 'dark' ? 'Light' : 'Dark'}
    </button>
  )
}

function Header() {
  return (
    <header className="nav">
      <div className="container nav-inner">
        <a href="#top" className="brand">DK</a>
        <nav aria-label="Main">
          <a href="#projects">Projects</a>
          <a href="#experience">Experience</a>
          <a href="#skills">Skills</a>
          <a href="#contact">Contact</a>
          <ThemeToggle />
        </nav>
      </div>
    </header>
  )
}

function Hero() {
  return (
    <section id="top" className="hero">
      <div className="container hero-grid">
        <div>
        <p className="eyebrow"><span className="dot" /> Available for new roles</p>
        <h1>{profile.name}</h1>
        <p className="role">{profile.title}</p>
        <p className="lead">{profile.intro}</p>
        <div className="buttons">
          <a className="btn primary" href={profile.cv} download>Download CV</a>
          <a className="btn" href={profile.github} target="_blank" rel="noreferrer">GitHub</a>
          <a className="btn" href={profile.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
          <a className="btn" href={`mailto:${profile.email}`}>Email</a>
        </div>
        </div>
        <aside className="glance" aria-label="At a glance">
          <h3>At a glance</h3>
          <dl>
            <div><dt>Based in</dt><dd>{profile.location}</dd></div>
            <div><dt>Open to</dt><dd>Remote work and relocation</dd></div>
            <div><dt>Main stack</dt><dd>Angular, NestJS, ASP.NET Core, PostgreSQL</dd></div>
            <div><dt>Recent work</dt><dd>ERP and print-management software</dd></div>
            <div><dt>Focus</dt><dd>Secure business applications</dd></div>
          </dl>
        </aside>
      </div>
    </section>
  )
}

function Section({ id, num, title, children }) {
  return (
    <section id={id} className="section">
      <div className="container">
        <p className="kicker">{num}</p>
        <h2>{title}</h2>
        {children}
      </div>
    </section>
  )
}

function Thumb({ p }) {
  const shot = p.shots && p.shots.find((s) => s.thumb) || (p.shots && p.shots[0])
  if (shot) {
    return (
      <div className="thumb">
        <img src={shot.src} alt="" loading="lazy" />
      </div>
    )
  }
  return (
    <div className={`shot ${p.theme}`} aria-hidden="true">
      <div className="mock">
        <div className="mock-bar"><i /><i /><i /></div>
        <div className="mock-body">
          <div className="mock-side"><b /><b /><b /><b /></div>
          <div className="mock-main"><em /><em /><em /><div className="mock-chart"><u /><u /><u /><u /><u /></div></div>
        </div>
      </div>
      <span className="shot-note">{p.note || 'Screenshots coming soon'}</span>
    </div>
  )
}

function ProjectCard({ p, onOpen }) {
  const hasDetails = true
  return (
    <article className="card">
      {hasDetails ? (
        <button className="card-hit" onClick={() => onOpen(p)} aria-haspopup="dialog" aria-label={`Open ${p.title} case study`}>
          <Thumb p={p} />
        </button>
      ) : <Thumb p={p} />}
      <div className="card-body">
        <h3>
          {p.title}
          {p.status && <span className="badge">{p.status}</span>}
        </h3>
        <p className="summary">{p.summary || p.problem}</p>
        <ul className="tags">
          {p.tags.slice(0, 5).map((t) => <li key={t}>{t}</li>)}
        </ul>
        <div className="links">
          {hasDetails && <button className="link-btn" onClick={() => onOpen(p)} aria-haspopup="dialog">View case study</button>}
          {p.demo && <a href={p.demo} target="_blank" rel="noreferrer">Live demo</a>}
          {p.repo && <a href={p.repo} target="_blank" rel="noreferrer">GitHub</a>}
        </div>
      </div>
    </article>
  )
}

function CaseStudy({ p, onClose }) {
  const ref = useRef(null)
  const [i, setI] = useState(0)
  const shots = p.shots || []
  const n = shots.length
  useEffect(() => {
    const d = ref.current
    d.showModal()
    document.body.style.overflow = 'hidden'
    return () => { document.body.style.overflow = '' }
  }, [])
  useEffect(() => {
    const onKey = (e) => {
      if (!n) return
      if (e.key === 'ArrowRight') setI((v) => (v + 1) % n)
      if (e.key === 'ArrowLeft') setI((v) => (v - 1 + n) % n)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [n])
  const s = shots[i]
  return (
    <dialog
      ref={ref}
      className="modal"
      aria-labelledby="cs-title"
      onClose={onClose}
      onClick={(e) => { if (e.target === ref.current) ref.current.close() }}
    >
      <div className="modal-inner">
        <header className="modal-head">
          <h3 id="cs-title">{p.title}</h3>
          <button className="icon-btn" onClick={() => ref.current.close()} aria-label="Close case study">Close ✕</button>
        </header>
        <div className={`modal-grid${n ? '' : ' no-shots'}`}>
          {n > 0 && (<div className="viewer">
            <figure>
              <a href={s.full || s.src} target="_blank" rel="noreferrer" title="Open image in a new tab">
                <img src={s.src} alt={s.alt} />
              </a>
              <figcaption>{i + 1} / {n} · {s.label}</figcaption>
            </figure>
            <div className="strip" role="tablist" aria-label="Screenshots">
              {shots.map((x, k) => (
                <button key={x.src} role="tab" aria-selected={k === i} className={k === i ? 'on' : ''} onClick={() => setI(k)}>
                  <img src={x.src} alt="" loading="lazy" />
                  <span>{x.label}</span>
                </button>
              ))}
            </div>
          </div>)}
          <div className="story">
            <h4>Problem</h4><p>{p.problem}</p>
            <h4>What I built</h4><p>{p.result}</p>
            {p.hard && (<><h4>Hard part</h4><p>{p.hard}</p></>)}
            <h4>Stack</h4>
            <ul className="tags">{p.tags.map((t) => <li key={t}>{t}</li>)}</ul>
            <div className="buttons">
              {p.repo && <a className="btn primary" href={p.repo} target="_blank" rel="noreferrer">View on GitHub</a>}
              {p.demo && <a className="btn" href={p.demo} target="_blank" rel="noreferrer">Live demo</a>}
            </div>
          </div>
        </div>
      </div>
    </dialog>
  )
}

export default function App() {
  const [open, setOpen] = useState(null)
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Section num="01" id="projects" title="Projects">
          <div className="grid">
            {projects.map((p) => <ProjectCard key={p.title} p={p} onOpen={setOpen} />)}
          </div>
        </Section>
        <Section num="02" id="experience" title="Experience">
          <div className="timeline">
            {experience.map((e) => (
              <article key={e.role + e.period} className="job">
                <div className="job-head">
                  <h3>{e.role}</h3>
                  <span className="muted">{e.company} · {e.period}</span>
                </div>
                <ul>{e.points.map((pt) => <li key={pt}>{pt}</li>)}</ul>
              </article>
            ))}
          </div>
        </Section>
        <Section num="03" id="skills" title="Skills">
          <div className="skills">
            {skills.map((s) => (
              <div key={s.group}>
                <h3>{s.group}</h3>
                <ul className="tags">{s.items.map((i) => <li key={i}>{i}</li>)}</ul>
              </div>
            ))}
          </div>
        </Section>
        <Section num="04" id="contact" title="Contact">
          <p className="lead">
            Open to remote work and relocation. Based in {profile.location}.
          </p>
          <div className="buttons">
            <a className="btn primary" href={`mailto:${profile.email}`}>{profile.email}</a>
            <a className="btn" href={profile.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
            <a className="btn" href={profile.github} target="_blank" rel="noreferrer">GitHub</a>
          </div>
        </Section>
      </main>
      {open && <CaseStudy p={open} onClose={() => setOpen(null)} />}
      <footer className="footer">
        <div className="container">© {new Date().getFullYear()} {profile.name}</div>
      </footer>
    </>
  )
}
