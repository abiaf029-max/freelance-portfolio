import { useEffect, useRef, useState } from 'react'

export default function Section({ id, title, intro, children }) {
  const ref = useRef(null)
  const [shown, setShown] = useState(false)
  useEffect(() => {
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) { setShown(true); io.disconnect() }
    })
    io.observe(ref.current)
    return () => io.disconnect()
  }, [])
  return (
    <section id={id} ref={ref} className={`reveal ${shown ? 'shown' : ''} mx-auto max-w-6xl px-5 py-20 md:py-28`}>
      <h2 className="text-3xl font-bold tracking-tight md:text-4xl">{title}</h2>
      {intro && <p className="mt-4 max-w-2xl text-muted leading-relaxed">{intro}</p>}
      <div className="mt-12">{children}</div>
    </section>
  )
}
