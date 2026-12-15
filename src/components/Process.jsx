import Section from './Section.jsx'
import { steps } from '../data.js'

export default function Process() {
  return (
    <Section id="process" title="How we'll work">
      <ol className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
        {steps.map(([title, text], i) => (
          <li key={title} className="border-t-2 border-sage pt-5">
            <span className="font-mono text-accent">{i + 1}</span>
            <h3 className="mt-2 font-bold">{title}</h3>
            <p className="mt-2 text-sm leading-relaxed text-muted">{text}</p>
          </li>
        ))}
      </ol>
    </Section>
  )
}
