import { useEffect, useRef, useState } from 'react'

// ✏️ EDIT YOUR WORDS HERE
const NAME = 'Mansha', ME = 'Aryan'
const LOVE = 'Hu tane prem karu chu, ane darek divase tane prem karto rahish.'
const QUOTES = [
  ['I’m being gentle with you because I know I’m not only holding you now, but also the little girl inside you who once carried so much pain that you never deserved.',
   'I want you to feel safe, loved and cared for in every moment with me. I’m willing to give you the purest, gentlest and most genuine love that you deserve.'],
  ['I’d kiss all of the insecurities you think you have, just to prove how perfect you are.'],
  ['I don’t care how bad your past was, but if I choose you, I will accept all your scars and insecurities with all my heart.'],
]
const PHOTOS = [
  ['train.jpg', 'Local train, and I still look at you like this.'],
  ['kitten.jpg', 'You, with a kitten. My favourite you.'],
  ['roof.jpg', 'Mumbai glowing red, and you next to me.'],
  ['kiss.jpg', 'This. Just this.'],
  ['night.jpg', 'Even in the dark, you’re who I hold on to.'],
]

function Reveal({ children, delay = 0 }) {
  const r = useRef(), [on, setOn] = useState(false)
  useEffect(() => {
    const o = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setOn(true); o.disconnect() } }, { threshold: 0.2 })
    o.observe(r.current); return () => o.disconnect()
  }, [])
  return <div ref={r} className={'rv' + (on ? ' on' : '')} style={{ transitionDelay: delay + 'ms' }}>{children}</div>
}

function Type({ text, speed = 90 }) {
  const [n, setN] = useState(0)
  useEffect(() => { if (n < text.length) { const t = setTimeout(() => setN(n + 1), speed); return () => clearTimeout(t) } }, [n, text, speed])
  return <>{text.slice(0, n)}<span className="caret" /></>
}

const Hearts = () => (
  <div className="hearts" aria-hidden="true">
    {Array.from({ length: 24 }, (_, i) => (
      <span key={i} style={{ left: (i * 41) % 100 + '%', fontSize: 12 + (i % 4) * 8, animationDelay: (i % 8) * 1.2 + 's', animationDuration: 9 + (i % 5) * 2 + 's' }}>♥</span>
    ))}
  </div>
)

export default function App() {
  const [stage, setStage] = useState(0)      // 0 envelope, 1 opening, 2 open
  const [bursts, setBursts] = useState([])
  const [yes, setYes] = useState(false), [time, setTime] = useState(false)

  useEffect(() => {
    const f = () => document.documentElement.style.setProperty('--sy', window.scrollY)
    f(); window.addEventListener('scroll', f, { passive: true }); return () => window.removeEventListener('scroll', f)
  }, [])

  const burst = (e) => {
    const id = Math.random(); setBursts((b) => [...b, { id, x: e.clientX, y: e.clientY }])
    setTimeout(() => setBursts((b) => b.filter((x) => x.id !== id)), 1000)
  }
  const openIt = () => { setStage(1); setTimeout(() => setStage(2), 1100) }

  return (
    <>
      <Hearts />
      {stage < 2 && (
        <div className={'env' + (stage === 1 ? ' out' : '')}>
          <p className="hand">a little something for</p>
          <h1>{NAME}</h1>
          <button className="seal" onClick={openIt} aria-label="Open">♥</button>
          <p className="hint">tap the heart</p>
        </div>
      )}
      {stage >= 1 && (
        <main>
          <header className="hero">
            <div className="arch"><img src="/photos/hero.jpg" alt="Aryan and Mansha smiling, heads together" /></div>
            <h1><Type text={NAME + ','} /></h1>
            <p className="hand big">scroll slowly. all of this is for you.</p>
            <span className="down" aria-hidden="true">⌄</span>
          </header>

          <section><Reveal><p className="q">{QUOTES[0][0]}</p><p className="sub">{QUOTES[0][1]}</p></Reveal></section>

          <section className="gallery">
            {PHOTOS.slice(0, 2).map(([f, c], i) => (
              <Reveal key={f} delay={i * 150}><figure className="pol" onClick={burst}><img src={'/photos/' + f} alt={c} /><figcaption className="hand">{c}</figcaption></figure></Reveal>
            ))}
          </section>

          <section><Reveal><p className="q">{QUOTES[1][0]}</p></Reveal></section>

          <section className="gallery">
            {PHOTOS.slice(2, 4).map(([f, c], i) => (
              <Reveal key={f} delay={i * 150}><figure className="pol" onClick={burst}><img src={'/photos/' + f} alt={c} /><figcaption className="hand">{c}</figcaption></figure></Reveal>
            ))}
          </section>

          <section><Reveal><p className="q">{QUOTES[2][0]}</p></Reveal></section>

          <section className="gallery">
            <Reveal><figure className="pol" onClick={burst}><img src={'/photos/' + PHOTOS[4][0]} alt={PHOTOS[4][1]} /><figcaption className="hand">{PHOTOS[4][1]}</figcaption></figure></Reveal>
            <Reveal delay={150}><div className="vid"><p className="hand big">one more thing</p><video src="/us.mp4" controls playsInline preload="metadata" /></div></Reveal>
          </section>

          <section className="loveline"><Reveal><span className="bigheart" aria-hidden="true">♥</span><p className="love">{LOVE}</p></Reveal></section>

          <section className="end">
            <Reveal>
              <h2>I choose you. Do you believe me?</h2>
              {!yes && !time && (
                <div className="btns">
                  <button className="yes" onClick={() => setYes(true)}>Yes, I do</button>
                  <button className="soft" onClick={() => setTime(true)}>I need a little time</button>
                </div>
              )}
              {yes && <p className="q pop">Then stay a little closer. I’m not going anywhere.<span className="hand big">— {ME}</span></p>}
              {time && <p className="q pop">Take all the time you need. I’ll still be right here.<span className="hand big">— {ME}</span></p>}
            </Reveal>
          </section>
        </main>
      )}
      {yes && <div className="rain" aria-hidden="true">{Array.from({ length: 50 }, (_, i) => <span key={i} style={{ left: (i * 37) % 100 + '%', animationDelay: (i % 10) * 0.25 + 's', fontSize: 16 + (i % 5) * 6 }}>{i % 3 ? '💗' : '🌸'}</span>)}</div>}
      {bursts.map((b) => <div key={b.id} className="burst" style={{ left: b.x, top: b.y }}>{[0, 1, 2, 3, 4, 5, 6, 7].map((i) => <i key={i} style={{ '--a': i * 45 + 'deg' }}>♥</i>)}</div>)}
    </>
  )
}
