import { links, profile } from '../data.js'

export default function Footer() {
  return (
    <footer className="border-t border-ink/10 bg-panel">
      <div className="mx-auto max-w-6xl space-y-6 px-5 py-12 text-sm text-muted">
        <p className="text-lg font-bold text-ink">{profile.name}</p>
        <p>{profile.tagline}</p>
        <nav aria-label="Footer" className="flex flex-wrap gap-5">
          {links.map(l => <a key={l} href={`#${l.toLowerCase()}`} className="hover:text-ink">{l}</a>)}
          <a href={profile.github} className="text-accent">GitHub</a>
          <a href={profile.linkedin} className="text-accent">LinkedIn</a>
        </nav>
        <p>© {new Date().getFullYear()} {profile.name}</p>
      </div>
    </footer>
  )
}
