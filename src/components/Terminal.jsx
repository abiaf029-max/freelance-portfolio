import { useEffect, useRef, useState } from 'react'
import { projects } from '../data.js'

const commands = {
  help: 'Commands: about, skills, projects, contact, clear',
  about: 'I build practical software with Python and C++.',
  skills: 'Python, C++, data structures, algorithms, OOP, Git',
  projects: projects.map(p => `${p.title} (${p.status})`).join('\n'),
  contact: 'Scroll to Contact, or click "Let\'s Talk".'
}

export default function Terminal() {
  const [log, setLog] = useState([['help', commands.help]])
  const [value, setValue] = useState('')
  const box = useRef(null)
  useEffect(() => { box.current.scrollTop = box.current.scrollHeight }, [log])

  const run = raw => {
    const cmd = raw.trim().toLowerCase()
    if (!cmd) return
    if (cmd === 'clear') setLog([])
    else setLog(l => [...l, [cmd, commands[cmd] || 'Unknown command. Try help.']])
    setValue('')
  }

  return (
    <div className="min-w-0 overflow-hidden rounded-xl border border-ink/10 bg-panel font-mono text-sm shadow-2xl shadow-black/40">
      <div className="border-b border-ink/10 px-4 py-3 text-muted">portfolio: interactive terminal</div>
      <div ref={box} aria-live="polite" className="h-64 space-y-3 overflow-y-auto p-4">
        {log.map(([c, out], i) => (
          <div key={i}>
            <p><span className="text-accent">$</span> {c}</p>
            <p className="whitespace-pre-wrap text-muted">{out}</p>
          </div>
        ))}
      </div>
      <div className="flex flex-wrap gap-2 px-4 pb-3">
        {['about', 'skills', 'projects', 'contact'].map(c => (
          <button key={c} onClick={() => run(c)} className="rounded border border-ink/15 px-2 py-1 text-sage hover:border-sage">{c}</button>
        ))}
      </div>
      <label className="flex gap-2 border-t border-ink/10 px-4 py-3">
        <span className="text-accent">$</span>
        <input value={value} onChange={e => setValue(e.target.value)} onKeyDown={e => e.key === 'Enter' && run(value)}
          placeholder="type a command" aria-label="Terminal command" className="w-full bg-transparent text-base sm:text-sm" />
      </label>
    </div>
  )
}
