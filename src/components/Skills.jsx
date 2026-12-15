import Section from './Section.jsx'
import { skills } from '../data.js'

export default function Skills() {
  return (
    <Section id="skills" title="Technical skills">
      <div className="grid gap-10 md:grid-cols-3">
        {Object.entries(skills).map(([group, list]) => (
          <div key={group}>
            <h3 className="mb-3 font-bold text-accent">{group}</h3>
            <ul>
              {list.map(([name, level]) => (
                <li key={name} className="flex justify-between gap-3 border-b border-ink/10 py-3">
                  <span>{name}</span><span className="text-sm text-muted">{level}</span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </Section>
  )
}
