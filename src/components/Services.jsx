import Section from './Section.jsx'
import { services } from '../data.js'

export default function Services({ onDiscuss }) {
  return (
    <Section id="services" title="How I can help" intro="Well-defined projects with a clear scope agreed before any work begins.">
      <div className="grid gap-5 md:grid-cols-3">
        {services.map(s => (
          <article key={s.title} className="flex flex-col rounded-xl bg-panel p-7">
            <h3 className="text-xl font-bold">{s.title}</h3>
            <p className="mt-3 text-muted">{s.text}</p>
            <ul className="my-6 list-disc space-y-2 pl-5 text-sm marker:text-accent">
              {s.items.map(i => <li key={i}>{i}</li>)}
            </ul>
            <a href="#contact" onClick={() => onDiscuss(s.title)} className="btn btn-line mt-auto">Discuss a Project</a>
          </article>
        ))}
      </div>
    </Section>
  )
}
