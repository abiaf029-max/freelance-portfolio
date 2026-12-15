import { useState } from 'react'
import { Menu, X } from 'lucide-react'
import { links, profile } from '../data.js'

export default function Navbar() {
  const [open, setOpen] = useState(false)
  return (
    <header className="sticky top-0 z-20 border-b border-ink/10 bg-bg/90 backdrop-blur">
      <nav aria-label="Main" className="mx-auto flex max-w-6xl flex-wrap items-center justify-between px-5 py-3">
        <a href="#home" className="text-lg font-bold">{profile.name}</a>
        <button className="p-2 lg:hidden" onClick={() => setOpen(!open)} aria-expanded={open} aria-label="Toggle menu">
          {open ? <X /> : <Menu />}
        </button>
        <div className={`${open ? 'flex' : 'hidden'} w-full flex-col gap-4 py-4 lg:flex lg:w-auto lg:flex-row lg:items-center lg:gap-7 lg:py-0`}>
          {links.map(l => (
            <a key={l} href={`#${l.toLowerCase()}`} onClick={() => setOpen(false)} className="text-sm text-muted hover:text-ink">{l}</a>
          ))}
          <a href="#contact" onClick={() => setOpen(false)} className="btn btn-main">Let's Work Together</a>
        </div>
      </nav>
    </header>
  )
}
