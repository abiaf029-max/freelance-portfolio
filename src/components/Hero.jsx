import Terminal from './Terminal.jsx'
import { profile } from '../data.js'

export default function Hero() {
  return (
    <section id="home" className="mx-auto grid max-w-6xl items-center gap-12 px-5 py-16 lg:min-h-[85vh] lg:grid-cols-2">
      <div>
        <p className="text-sage">{profile.title}</p>
        <h1 className="mt-4 text-4xl font-bold leading-tight tracking-tight sm:text-6xl">Building software that solves real problems.</h1>
        <p className="mt-6 max-w-lg text-lg leading-relaxed text-muted">Python and C++ developer focused on practical applications, automation, algorithms, and custom software solutions.</p>
        <div className="mt-8 flex flex-wrap gap-3">
          <a href="#projects" className="btn btn-main">View My Work</a>
          <a href="#contact" className="btn btn-line">Let's Talk</a>
        </div>
      </div>
      <Terminal />
    </section>
  )
}
