import { useState } from 'react'
import { ArrowUpRight } from 'lucide-react'
import Section from './Section.jsx'
import { projects } from '../data.js'

function Card({ p }) {
  const [open, setOpen] = useState(false)
  return (
    <article className="rounded-xl border border-ink/10 bg-panel p-7 transition hover:-translate-y-1 hover:border-accent/60">
      <p className="text-sm text-sage">{p.status}</p>
      <h3 className="mt-2 text-xl font-bold">{p.title}</h3>
      <p className="mt-4 text-muted"><strong className="text-ink">Problem: </strong>{p.problem}</p>
      <p className="mt-2 text-muted"><strong className="text-ink">{p.status === 'Completed' ? 'Solution: ' : 'Planned solution: '}</strong>{p.solution}</p>
      <ul className="mt-5 flex flex-wrap gap-2 font-mono text-xs">
        {p.tech.map(t => <li key={t} className="rounded bg-bg px-2 py-1">{t}</li>)}
      </ul>
      {open && (
        <ul className="mt-5 list-disc space-y-1 pl-5 text-sm marker:text-accent">
          {p.features.map(f => <li key={f}>{f}</li>)}
        </ul>
      )}
      <div className="mt-6 flex flex-wrap items-center gap-4">
        <button onClick={() => setOpen(!open)} aria-expanded={open} className="btn btn-line">{open ? 'Hide details' : 'Project details'}</button>
        {p.repo
          ? <a href={p.repo} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 text-sm text-accent">GitHub repository <ArrowUpRight size={16} /></a>
          : <span className="text-sm text-muted">GitHub link coming soon</span>}
      </div>
    </article>
  )
}

export default function Projects() {
  const [filter, setFilter] = useState('All')
  return (
    <Section id="projects" title="Featured projects" intro="Practical builds I'm planning and working on. Each card shows its current status.">
      <div className="mb-8 flex gap-2">
        {['All', 'Python', 'C++'].map(f => (
          <button key={f} onClick={() => setFilter(f)} aria-pressed={filter === f} className={`btn ${filter === f ? 'btn-main' : 'btn-line'}`}>{f}</button>
        ))}
      </div>
      <div className="grid items-start gap-5 md:grid-cols-2">
        {projects.filter(p => filter === 'All' || p.lang === filter).map(p => <Card key={p.title} p={p} />)}
      </div>
    </Section>
  )
}
