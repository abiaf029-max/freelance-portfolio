import Section from './Section.jsx'
import { profile } from '../data.js'

export default function About() {
  return (
    <Section id="about" title="About me">
      <div className="grid gap-10 md:grid-cols-2">
        <p className="text-2xl leading-snug">{profile.tagline}</p>
        <div className="space-y-4 leading-relaxed text-muted">
          <p>I'm an independent developer who enjoys programming and working through a problem until the solution is clear. I write Python for applications and automation, and C++ where data structures, algorithms and performance matter.</p>
          <p>I'm early in my freelance journey, so you get direct communication, careful attention and an honest answer about what I can deliver. I keep learning with every project.</p>
        </div>
      </div>
    </Section>
  )
}
