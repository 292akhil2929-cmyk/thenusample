import React, { useEffect, useRef, useState } from 'react'
import { createRoot } from 'react-dom/client'
import { AnimatePresence, motion, useMotionTemplate, useMotionValue, useReducedMotion, useScroll, useSpring, useTransform } from 'motion/react'
import { ArrowDown, ArrowRight, CarFront, Check, Coffee, Headphones, Home, Plane, Shirt, Smartphone, Sparkles, Users, UtensilsCrossed, Wifi } from 'lucide-react'
import './styles.css'

const appStore = 'https://apps.apple.com/app/id6800039263'

const services = [
  { icon: CarFront, name: 'Pickup', label: 'Terminal to your door', color: '#ff7a3d', className: 'card-wide' },
  { icon: Wifi, name: 'UAE SIM', label: 'Live before baggage claim', color: '#775cff' },
  { icon: Home, name: 'Home', label: 'A person on your side', color: '#1ca67a', className: 'card-tall' },
  { icon: Users, name: 'People', label: 'Roommates who actually fit', color: '#ff4f8b' },
  { icon: UtensilsCrossed, name: 'Food', label: 'Home-style, class-time ready', color: '#ee9c22' },
  { icon: Shirt, name: 'Laundry', label: 'Pickup. Clean. Back.', color: '#2c83ff', className: 'card-wide' },
]

const steps = [
  { time: 'T−30', kicker: 'BEFORE YOU BOARD', title: 'Book the calm before the landing.', body: 'Your SIM, airport pickup and first meals can be ready while you are still packing.', icon: Plane, status: '3 things ready' },
  { time: 'T+00', kicker: 'DXB ARRIVALS', title: 'A familiar name in a new city.', body: 'Meet your driver at arrivals, switch on your UAE number and let someone else handle the route.', icon: CarFront, status: 'Driver tracking' },
  { time: 'T+02', kicker: 'DUBAI, DAY TWO', title: 'Keys, people, dinner. Sorted.', body: 'Shortlist a home, match with verified students and schedule food around your actual classes.', icon: Home, status: 'You are home' },
]

function Reveal({ children, className = '', delay = 0 }) {
  return <motion.div className={className} initial={{ opacity: 0, y: 32 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '-70px' }} transition={{ duration: .75, delay, ease: [.22, 1, .36, 1] }}>{children}</motion.div>
}

function CursorGlow() {
  const x = useMotionValue(-100)
  const y = useMotionValue(-100)
  useEffect(() => {
    const move = e => { x.set(e.clientX); y.set(e.clientY) }
    window.addEventListener('pointermove', move)
    return () => window.removeEventListener('pointermove', move)
  }, [x, y])
  return <motion.div className="cursor-glow" style={{ x, y }} aria-hidden="true" />
}

function Nav() {
  const [open, setOpen] = useState(false)
  return <header className="nav-shell">
    <a className="brand" href="#top" aria-label="THENU home"><span>TH</span><i>ENU</i></a>
    <nav className={open ? 'nav-links is-open' : 'nav-links'} aria-label="Main navigation">
      <a href="#journey" onClick={() => setOpen(false)}>Your first week</a>
      <a href="#services" onClick={() => setOpen(false)}>Services</a>
      <a href="#connect" onClick={() => setOpen(false)}>Community</a>
    </nav>
    <a className="pill-button nav-cta" href={appStore}>Get the app <ArrowRight size={16} /></a>
    <button className="menu-button" aria-label="Toggle menu" aria-expanded={open} onClick={() => setOpen(v => !v)}><span /><span /></button>
  </header>
}

function Phone() {
  return <motion.div className="phone" initial={{ opacity: 0, y: 80, rotate: 4 }} animate={{ opacity: 1, y: 0, rotate: -2 }} transition={{ delay: .65, duration: 1, ease: [.16, 1, .3, 1] }}>
    <div className="phone-island" />
    <div className="phone-top"><b>THENU</b><Sparkles size={17} /></div>
    <p className="phone-welcome">Good morning, Aisha <span>👋</span></p>
    <div className="arrival-card">
      <div><small>YOUR ARRIVAL</small><strong>DXB <span>→</span> DSO</strong></div>
      <span className="live"><i /> LIVE</span>
      <div className="arrival-meta"><span>06:40</span><span>EK 204</span><span>T3</span></div>
    </div>
    <div className="phone-section"><span>Your first week</span><small>3 of 6 ready</small></div>
    <div className="phone-grid">
      {services.slice(0, 6).map(({ icon: Icon, name, color }, i) => <div className={i < 2 ? 'phone-service active' : 'phone-service'} key={name}><span style={{ background: `${color}20`, color }}><Icon size={18} /></span><small>{name}</small>{i < 2 && <Check size={12} />}</div>)}
    </div>
    <div className="support-strip"><span><Headphones size={16} /> Human help</span><small>Avg. reply 4 min</small></div>
  </motion.div>
}

function Hero() {
  const reduce = useReducedMotion()
  const heroRef = useRef(null)
  const { scrollYProgress } = useScroll({ target: heroRef, offset: ['start start', 'end start'] })
  const photoY = useTransform(scrollYProgress, [0, 1], ['0%', '16%'])
  const copyY = useTransform(scrollYProgress, [0, 1], ['0%', '30%'])
  return <section className="hero" id="top" ref={heroRef}>
    <motion.div className="hero-photo" style={{ y: reduce ? 0 : photoY }}><img src="/thenu-students.webp" alt="International students arriving together in Dubai" /></motion.div>
    <div className="hero-wash" />
    <div className="flight-path" aria-hidden="true"><svg viewBox="0 0 900 220"><motion.path d="M-40 200 C 160 120, 340 230, 540 90 S 810 80, 940 -10" fill="none" stroke="currentColor" strokeWidth="2" strokeDasharray="7 10" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 2.4, delay: .3 }} /></svg><motion.span initial={{ offsetDistance: '0%' }} animate={{ offsetDistance: '100%' }} transition={{ duration: 2.4, delay: .3, ease: 'easeInOut' }}><Plane size={20} /></motion.span></div>
    <motion.div className="hero-copy" style={{ y: reduce ? 0 : copyY }}>
      <motion.div className="eyebrow arrival-label" initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: .15 }}><Plane size={15} /> DUBAI, YOUR NEW HOME</motion.div>
      <h1><motion.span initial={{ y: '110%' }} animate={{ y: 0 }} transition={{ duration: .9, ease: [.16, 1, .3, 1] }}>Land in Dubai.</motion.span><motion.span className="gradient-text" initial={{ y: '110%' }} animate={{ y: 0 }} transition={{ duration: .9, delay: .1, ease: [.16, 1, .3, 1] }}>Already connected.</motion.span></h1>
      <motion.p initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: .5 }}>Pickup, SIM, home, food, laundry and people—handled before your plane touches down.</motion.p>
      <motion.div className="hero-actions" initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: .65 }}><a href={appStore} className="primary-button">Get the app <ArrowRight size={18} /></a><a href="#journey" className="text-button">See your first week <ArrowDown size={17} /></a></motion.div>
    </motion.div>
    <div className="phone-wrap"><Phone /></div>
    <div className="service-ribbon"><div className="ribbon-track">{[...services, ...services].map(({ icon: Icon, name }, i) => <span key={`${name}-${i}`}><Icon size={18} /> {name}</span>)}</div></div>
  </section>
}

function Marquee() {
  const words = ['Never arrive alone', 'Your first week, handled', 'Dubai starts here']
  return <div className="marquee" aria-hidden="true"><div>{[...words, ...words].map((word, i) => <React.Fragment key={i}><span>{word}</span><i>✦</i></React.Fragment>)}</div></div>
}

function Journey() {
  const [active, setActive] = useState(0)
  return <section className="journey section" id="journey">
    <div className="section-heading"><Reveal><span className="eyebrow">YOUR ARRIVAL MODE</span><h2>From flight mode<br />to <em>home mode.</em></h2></Reveal><Reveal delay={.1}><p>One changing city. One calm timeline. Tap through the moments THENU handles for you.</p></Reveal></div>
    <div className="timeline-tabs" role="tablist" aria-label="Arrival journey">
      {steps.map((step, i) => <button key={step.time} role="tab" aria-selected={active === i} className={active === i ? 'active' : ''} onClick={() => setActive(i)}><span>{step.time}</span><small>{step.kicker}</small>{active === i && <motion.i layoutId="active-tab" />}</button>)}
    </div>
    <div className="timeline-stage">
      <AnimatePresence mode="wait">
        <motion.div className="timeline-copy" key={active} initial={{ opacity: 0, x: -22 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: 22 }} transition={{ duration: .38 }}><span className="step-count">0{active + 1} / 03</span><h3>{steps[active].title}</h3><p>{steps[active].body}</p><div className="status-chip"><span><Check size={14} /></span>{steps[active].status}</div></motion.div>
      </AnimatePresence>
      <div className="route-card">
        <div className="route-top"><span>THENU ROUTE</span><small>LIVE JOURNEY</small></div>
        <svg viewBox="0 0 700 230" aria-hidden="true"><path className="route-base" d="M30 180 C150 180 160 50 280 70 S420 210 520 130 S620 30 680 50" /><motion.path key={active} className="route-active" d="M30 180 C150 180 160 50 280 70 S420 210 520 130 S620 30 680 50" initial={{ pathLength: 0 }} animate={{ pathLength: (active + 1) / 3 }} transition={{ duration: .7, ease: 'easeOut' }} /><circle cx="30" cy="180" r="8" /><circle cx="280" cy="70" r="8" /><circle cx="520" cy="130" r="8" /><circle cx="680" cy="50" r="8" /></svg>
        <div className="route-labels"><span>BOARD</span><span>LAND</span><span>SETTLE</span><span>BEGIN</span></div>
      </div>
    </div>
  </section>
}

function Services() {
  return <section className="services section" id="services">
    <div className="section-heading light"><Reveal><span className="eyebrow">THE FIRST WEEK, SOLVED</span><h2>Six less things<br />to <em>figure out.</em></h2></Reveal><Reveal delay={.1}><p>Real services, verified partners and human support—inside one app that understands why week one feels like a lot.</p></Reveal></div>
    <div className="bento-grid">
      {services.map(({ icon: Icon, name, label, color, className = '' }, i) => <Reveal key={name} className={`service-card ${className}`} delay={i * .035}><div className="service-icon" style={{ '--card-color': color }}><Icon /></div><div><span>0{i + 1}</span><h3>{name}</h3><p>{label}</p></div><ArrowRight className="card-arrow" /><div className="card-orb" style={{ background: color }} /></Reveal>)}
    </div>
  </section>
}

function Connect() {
  return <section className="connect section" id="connect">
    <div className="connect-copy"><Reveal><span className="eyebrow">NOT JUST A SERVICE APP</span><h2>Find your people.<br /><em>Then find the city.</em></h2><p>Verified students, roommate matching and campus-spanning nights that turn a new contact list into an actual circle.</p><div className="community-stats"><div><strong>30+</strong><span>Dubai universities invited</span></div><div><strong>150</strong><span>Founding passes</span></div></div></Reveal></div>
    <Reveal className="ticket-wrap" delay={.12}><motion.div className="event-ticket" whileHover={{ rotate: -1.5, y: -8 }} transition={{ type: 'spring', stiffness: 260, damping: 18 }}><div className="ticket-head"><span>THENU CONNECT</span><span>FOUNDING PASS</span></div><div className="ticket-main"><small>ONE ROOM. EVERY CAMPUS.</small><h3>The night<br />you stop being new.</h3><div className="ticket-meta"><div><span>DATE</span><b>23 SEP</b></div><div><span>DOORS</span><b>8:30 PM</b></div><div><span>PASS</span><b>AED 79</b></div></div></div><div className="ticket-stub"><span>DXB / 2026</span><div className="barcode" /><Coffee /><b>01</b></div></motion.div></Reveal>
  </section>
}

function FinalCTA() {
  return <section className="final-cta"><div className="blob blob-one" /><div className="blob blob-two" /><Reveal><span className="eyebrow">YOUR JOURNEY BEGINS HERE</span><h2>Arrive<br /><em>already home.</em></h2><p>Do future-you a favour. Handle the first week before it starts.</p><a className="primary-button light-button" href={appStore}>Download THENU <ArrowRight size={19} /></a></Reveal><div className="terminal-code">DXB · ONE WAY · GATE THENU · SEAT 01A</div></section>
}

function Footer() {
  return <footer><a className="brand footer-brand" href="#top"><span>TH</span><i>ENU</i></a><p>Dubai · made for the ones arriving.</p><nav><a href="https://thenu.app/support/">Support</a><a href="https://thenu.app/legal/privacy/">Privacy</a><a href="https://www.instagram.com/thenu.app/">Instagram</a></nav><small>© 2026 THENU TECHNOLOGIES–FZCO</small></footer>
}

function App() {
  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 28, restDelta: .001 })
  return <><motion.div className="progress" style={{ scaleX }} /><CursorGlow /><Nav /><main><Hero /><Marquee /><Journey /><Services /><Connect /><FinalCTA /></main><Footer /></>
}

createRoot(document.getElementById('root')).render(<React.StrictMode><App /></React.StrictMode>)
