import { useEffect, useRef, useState } from 'react'
import {
  AnimatePresence,
  MotionConfig,
  animate,
  motion,
  useInView,
  useMotionValue,
  useScroll,
  useSpring,
  useTransform,
} from 'motion/react'
import heroImg from './assets/hasan-hero.jpg'
import laptopImg from './assets/hasan-laptop.jpg'

const LIVE = 'https://deutsch-mit-hasan.netlify.app/'
const IG = 'https://www.instagram.com/deutsch.mit.hasan/'
const ease = [0.22, 1, 0.36, 1]

const up = (delay = 0) => ({
  initial: { opacity: 0, y: 40 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: '-60px' },
  transition: { duration: 0.7, ease, delay },
})

/* ---------------- kleine Bausteine ---------------- */

function Ar({ children, className = '' }) {
  return <p className={`ar ${className}`}>{children}</p>
}

function Kicker({ children }) {
  return <p className="mb-3 text-sm font-semibold text-gold">{children}</p>
}

function Heading({ kicker, de, ar, center }) {
  return (
    <motion.div {...up()} className={`mb-12 ${center ? 'text-center' : ''}`}>
      <Kicker>{kicker}</Kicker>
      <h2 className="text-4xl font-extrabold leading-[1.08] tracking-tight md:text-5xl">{de}</h2>
      {ar && <Ar className="mt-3 text-lg text-paper/60">{ar}</Ar>}
    </motion.div>
  )
}

function Magnetic({ children, href, solid = true, className = '' }) {
  const ref = useRef(null)
  const x = useMotionValue(0)
  const y = useMotionValue(0)
  const sx = useSpring(x, { stiffness: 220, damping: 15 })
  const sy = useSpring(y, { stiffness: 220, damping: 15 })
  return (
    <motion.a
      ref={ref}
      href={href}
      target={href.startsWith('http') ? '_blank' : undefined}
      rel="noreferrer"
      style={{ x: sx, y: sy }}
      onMouseMove={(e) => {
        const r = ref.current.getBoundingClientRect()
        x.set((e.clientX - r.left - r.width / 2) * 0.3)
        y.set((e.clientY - r.top - r.height / 2) * 0.3)
      }}
      onMouseLeave={() => { x.set(0); y.set(0) }}
      whileTap={{ scale: 0.95 }}
      className={`inline-flex min-h-12 items-center justify-center gap-2 rounded-full px-6 py-3 text-[15px] font-bold transition-[box-shadow,border-color] ${
        solid
          ? 'gold-bg text-ink shadow-[0_8px_30px_-8px_#d4af3799] hover:shadow-[0_10px_40px_-6px_#d4af37cc]'
          : 'border border-line text-paper hover:border-gold'
      } ${className}`}
    >
      {children}
    </motion.a>
  )
}

function Counter({ to, suffix = '' }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true })
  const [v, setV] = useState(0)
  useEffect(() => {
    if (!inView) return
    const c = animate(0, to, { duration: 1.6, ease, onUpdate: (n) => setV(Math.round(n)) })
    return () => c.stop()
  }, [inView, to])
  return <span ref={ref}>{v}{suffix}</span>
}

/* ---------------- Kopfbereich ---------------- */

function ScrollBar() {
  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 30 })
  return <motion.div style={{ scaleX }} className="gold-bg fixed inset-x-0 top-0 z-50 h-[3px] origin-left" />
}

const nav = [
  ['Kurse & Preise', '#preise'],
  ['Einstufungstest', '#test'],
  ['B1-Prüfung', '#b1'],
  ['Über Hasan', '#hasan'],
  ['FAQ', '#faq'],
]

function Header() {
  const [open, setOpen] = useState(false)
  const [solid, setSolid] = useState(false)
  useEffect(() => {
    const on = () => setSolid(window.scrollY > 40)
    on()
    window.addEventListener('scroll', on, { passive: true })
    return () => window.removeEventListener('scroll', on)
  }, [])
  return (
    <>
      <a href="#b1" className="block border-b border-line bg-coal px-4 py-2.5 text-center text-[13px] text-paper/80 hover:text-paper">
        <span className="text-gold">✦</span> Bald verfügbar: Online-Kurs Sprachbausteine B1 für die telc-Prüfung · 29 € →
      </a>
      <header
        className={`sticky top-0 z-40 transition-colors duration-300 ${solid ? 'border-b border-line bg-ink/80 backdrop-blur-lg' : ''}`}
      >
        <nav className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-4">
          <a href="#top" className="text-lg font-extrabold tracking-tight">
            deutsch<span className="text-gold">.</span>mit<span className="text-gold">.</span>hasan
          </a>
          <ul className="hidden gap-7 text-sm font-medium text-paper/70 lg:flex">
            {nav.map(([l, h]) => (
              <li key={h}><a href={h} className="transition-colors hover:text-paper">{l}</a></li>
            ))}
          </ul>
          <div className="flex items-center gap-2">
            <Magnetic href="#test" className="hidden !min-h-10 whitespace-nowrap !px-5 !py-2 text-sm min-[420px]:inline-flex">Kostenloser Test</Magnetic>
            <button
              aria-label="Menü"
              aria-expanded={open}
              onClick={() => setOpen(!open)}
              className="grid size-11 place-items-center rounded-full border border-line lg:hidden"
            >
              <motion.span animate={{ rotate: open ? 45 : 0 }} className="text-xl leading-none">+</motion.span>
            </button>
          </div>
        </nav>
        <AnimatePresence>
          {open && (
            <motion.ul
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="overflow-hidden border-t border-line bg-ink px-5 lg:hidden"
            >
              {[...nav, ['Kostenloser Test', '#test']].map(([l, h], i) => (
                <motion.li key={h + l} initial={{ x: -20, opacity: 0 }} animate={{ x: 0, opacity: 1 }} transition={{ delay: i * 0.04 }}>
                  <a href={h} onClick={() => setOpen(false)} className="block border-b border-line py-4 font-semibold">{l}</a>
                </motion.li>
              ))}
            </motion.ul>
          )}
        </AnimatePresence>
      </header>
    </>
  )
}

/* ---------------- Hero ---------------- */

const captions = [
  ['Ich verstehe fast alles …', 'بفهم تقريباً كل شي…'],
  ['… aber beim Sprechen fehlen mir die Wörter.', 'بس وقت الحكي بتروح مني الكلمات.'],
  ['Sprechen lernt man nur durch Sprechen.', 'الحكي بيتعلّم بالحكي.'],
]

function Hero() {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const imgY = useTransform(scrollYProgress, [0, 1], [0, 120])
  const glowY = useTransform(scrollYProgress, [0, 1], [0, 200])
  const [cap, setCap] = useState(0)
  useEffect(() => {
    const t = setInterval(() => setCap((c) => (c + 1) % captions.length), 3200)
    return () => clearInterval(t)
  }, [])

  // leichte 3D-Neigung der Fotokarte
  const rx = useMotionValue(0)
  const ry = useMotionValue(0)
  const srx = useSpring(rx, { stiffness: 120, damping: 14 })
  const sry = useSpring(ry, { stiffness: 120, damping: 14 })

  return (
    <section id="top" ref={ref} className="relative overflow-hidden">
      <motion.div style={{ y: glowY }} aria-hidden className="pointer-events-none absolute -right-40 -top-40 size-[44rem] rounded-full bg-gold/15 blur-[140px]" />
      <div className="relative mx-auto grid max-w-6xl items-center gap-12 px-5 pb-20 pt-12 md:grid-cols-[1.15fr_1fr] md:pt-20">
        <div>
          <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.2 }} className="mb-5 text-sm font-semibold text-gold">
            Deutsch-Coach für Arabischsprachige
          </motion.p>
          <h1 className="text-[clamp(3rem,8vw,5.6rem)] font-extrabold leading-[1] tracking-tight">
            <motion.span initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, ease, delay: 0.3 }} className="inline-block">
              Deutsch
            </motion.span>
            <motion.span initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, ease, delay: 0.45 }} className="relative inline-block text-paper/45">
              lernen
              <motion.span
                aria-hidden
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: 0.7, ease, delay: 1.1 }}
                className="gold-bg absolute inset-x-[-4px] top-[52%] h-[0.09em] origin-left rounded-full"
              />
            </motion.span>
            <br />
            <motion.span
              initial={{ opacity: 0, y: 40, filter: 'blur(8px)' }}
              animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
              transition={{ duration: 0.9, ease, delay: 1.5 }}
              className="gold-text inline-block pr-2 font-serif text-[1.15em] font-normal italic"
            >
              sprechen.
            </motion.span>
          </h1>
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, ease, delay: 1.8 }}>
            <p className="mt-7 max-w-lg text-lg leading-relaxed text-paper/75">
              Du hast viel Deutsch gelernt, aber im echten Gespräch fällt dir das Sprechen trotzdem schwer?
            </p>
            <Ar className="mt-2 max-w-lg text-paper/55">تعلّمت ألماني كتير، بس بالمحادثة الحقيقية لسا الحكي صعب عليك؟</Ar>
            <div className="mt-8 flex flex-wrap gap-3">
              <Magnetic href="#test">Kostenlosen Einstufungstest starten →</Magnetic>
              <Magnetic href="#preise" solid={false}>Kurse & Preise</Magnetic>
            </div>
            <p className="mt-4 text-sm text-paper/45">12 Fragen · ca. 5 Minuten · ohne Anmeldung</p>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.92, rotate: 2 }}
          animate={{ opacity: 1, scale: 1, rotate: 0 }}
          transition={{ duration: 1.1, ease, delay: 0.4 }}
          style={{ y: imgY, rotateX: srx, rotateY: sry, transformPerspective: 900 }}
          onMouseMove={(e) => {
            const r = e.currentTarget.getBoundingClientRect()
            ry.set(((e.clientX - r.left) / r.width - 0.5) * 10)
            rx.set(-((e.clientY - r.top) / r.height - 0.5) * 10)
          }}
          onMouseLeave={() => { rx.set(0); ry.set(0) }}
          className="relative mx-auto w-full max-w-sm"
        >
          <div className="relative overflow-hidden rounded-[2rem] border border-line shadow-[0_40px_100px_-30px_#000]">
            <img src={heroImg} alt="Hasan Zeino, Deutsch-Coach" className="aspect-[640/938] w-full object-cover" />
            <div className="absolute inset-x-3 top-3 flex justify-between text-xs font-semibold">
              <span className="rounded-full bg-ink/70 px-3 py-1.5 backdrop-blur">@deutsch.mit.hasan</span>
              <span className="rounded-full bg-ink/70 px-3 py-1.5 backdrop-blur"><span className="text-gold-hi">241K+</span> Follower</span>
            </div>
            <div className="absolute inset-x-4 bottom-5 flex justify-center">
              <AnimatePresence mode="wait">
                <motion.div
                  key={cap}
                  initial={{ opacity: 0, y: 14, scale: 0.96 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.45, ease }}
                  className="rounded-xl bg-ink/85 px-4 py-2.5 text-center backdrop-blur"
                >
                  <p className="text-sm font-bold">{captions[cap][0]}</p>
                  <Ar className="text-sm text-gold-hi">{captions[cap][1]}</Ar>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
          <motion.div
            animate={{ y: [0, -10, 0] }}
            transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
            className="absolute -left-6 top-1/3 hidden rounded-2xl border border-line bg-coal/90 px-4 py-3 text-sm shadow-xl backdrop-blur sm:block"
          >
            <span className="text-gold">●</span> Live über Zoom
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}

const facts = [
  ['max. 4 Personen', 'pro Gruppe'],
  ['Live über Zoom', 'von überall'],
  ['8 Termine', 'in 4 Wochen'],
  ['Erklärungen', 'auf Arabisch'],
]

function Facts() {
  return (
    <div className="border-y border-line bg-coal">
      <div className="mx-auto grid max-w-6xl grid-cols-2 gap-px bg-line md:grid-cols-4">
        {facts.map(([a, b], i) => (
          <motion.div key={a} {...up(i * 0.08)} className="bg-coal px-5 py-7">
            <p className="text-lg font-bold">{a}</p>
            <p className="text-sm text-paper/55">{b}</p>
          </motion.div>
        ))}
      </div>
    </div>
  )
}

/* ---------------- Lernweg ---------------- */

const paths = [
  { lvl: 'A2/B1', tag: 'Gruppe · max. 4', q: 'Du verstehst viel, aber beim Sprechen fehlen dir die Wörter?', ar: 'بتفهم كتير، بس وقت الحكي بتروح منك الكلمات؟', d: 'Alltagsthemen, direkte Korrektur, viel Redezeit für jede Person.', p: '200 €', u: 'ganzer Kurs', cta: 'Kurs A2/B1 ansehen', h: '#preise' },
  { lvl: 'B2/C1', tag: 'Gruppe · max. 4', q: 'Du sprichst schon, willst aber flüssiger und natürlicher klingen?', ar: 'بتحكي، بس بدك تحكي بطلاقة وبشكل طبيعي أكتر؟', d: 'Deutsch, wie es im echten Leben gesprochen wird, auch Umgangssprache.', p: '200 €', u: 'ganzer Kurs', cta: 'Kurs B2/C1 ansehen', h: '#preise' },
  { lvl: 'A2–C1', tag: '1:1', q: 'Du willst in deinem Tempo üben, mit voller Aufmerksamkeit?', ar: 'بدك تتدرّب على راحتك ومع اهتمام كامل إلك؟', d: '8 Einzelstunden in 4 Wochen, Uhrzeit nach Absprache.', p: '200 €', u: 'ganzer Kurs', cta: 'Einzelunterricht ansehen', h: '#preise' },
  { lvl: 'telc B1', tag: 'Online-Kurs', q: 'Die telc-B1-Prüfung steht an?', ar: 'عندك امتحان telc B1 قريب؟', d: 'Alle Prüfungsteile, Lernplan und 3 Modelltests – mit arabischer Erklärung zu jeder Aufgabe.', p: '79 €', u: 'einmalig', cta: 'Kurs ansehen', h: '#b1' },
]

function Paths() {
  return (
    <section className="mx-auto max-w-6xl px-5 py-28">
      <Heading kicker="Dein Lernweg" de="Welcher Weg passt zu dir?" ar="أي طريق بيناسبك؟" />
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {paths.map((c, i) => (
          <motion.a
            key={c.lvl}
            href={c.h}
            {...up(i * 0.1)}
            whileHover={{ y: -8 }}
            className="group relative flex flex-col overflow-hidden rounded-3xl border border-line bg-coal p-6 transition-colors hover:border-gold/60"
          >
            <div aria-hidden className="absolute -right-16 -top-16 size-40 rounded-full bg-gold/0 blur-3xl transition-colors duration-500 group-hover:bg-gold/25" />
            <div className="flex items-center justify-between text-xs font-semibold">
              <span className="rounded-full bg-gold/15 px-3 py-1 text-gold-hi">{c.lvl}</span>
              <span className="text-paper/50">{c.tag}</span>
            </div>
            <h3 className="mt-6 text-lg font-bold leading-snug">{c.q}</h3>
            <Ar className="mt-2 text-sm text-paper/55">{c.ar}</Ar>
            <p className="mt-4 flex-1 text-sm leading-relaxed text-paper/65">{c.d}</p>
            <p className="mt-6"><span className="text-3xl font-extrabold">{c.p}</span> <span className="text-sm text-paper/50">{c.u}</span></p>
            <span className="mt-4 text-sm font-semibold text-gold">{c.cta} <span className="inline-block transition-transform group-hover:translate-x-1">→</span></span>
          </motion.a>
        ))}
      </div>
      <motion.p {...up()} className="mt-10 text-center text-paper/65">
        Unsicher, welches Niveau du hast? Der kostenlose Test sagt es dir in 5 Minuten.{' '}
        <a href="#test" className="font-semibold text-gold underline-offset-4 hover:underline">Zum Einstufungstest →</a>
      </motion.p>
    </section>
  )
}

/* ---------------- Einstufungstest ---------------- */

const levels = ['A2', 'B1', 'B2', 'C1']

function Test() {
  return (
    <section id="test" className="relative overflow-hidden border-y border-line bg-coal py-28">
      <div aria-hidden className="absolute -left-40 top-10 size-[30rem] rounded-full bg-gold/10 blur-[120px]" />
      <div className="relative mx-auto grid max-w-6xl items-center gap-14 px-5 md:grid-cols-2">
        <div>
          <Heading kicker="Kostenloser Einstufungstest" de="Wo stehst du gerade?" ar="وين وصلت بالألماني؟ اختبار مجاني مع شرح بالعربي." />
          <ul className="space-y-4">
            {['Dein Niveau von A2 bis C1, mit 2 Hörfragen', 'Nach jeder Antwort eine kurze Erklärung auf Arabisch', 'Eine Kursempfehlung, die direkt mit deiner Anfrage mitgeht'].map((t, i) => (
              <motion.li key={t} {...up(i * 0.1)} className="flex gap-3 text-paper/80">
                <span className="mt-1 grid size-5 shrink-0 place-items-center rounded-full bg-gold text-[11px] font-bold text-ink">✓</span>
                {t}
              </motion.li>
            ))}
          </ul>
        </div>

        <motion.div {...up(0.15)} className="rounded-[2rem] border border-line bg-ink p-7 md:p-9">
          <div className="flex items-end gap-3">
            {levels.map((l, i) => (
              <div key={l} className="flex flex-1 flex-col items-center gap-2">
                <motion.div
                  initial={{ height: 0 }}
                  whileInView={{ height: 40 + i * 32 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.9, ease, delay: 0.3 + i * 0.15 }}
                  className={`w-full rounded-xl ${i === 1 ? 'gold-bg' : 'bg-line'}`}
                />
                <span className={`text-sm font-bold ${i === 1 ? 'text-gold' : 'text-paper/60'}`}>{l}</span>
              </div>
            ))}
          </div>
          <h3 className="mt-8 text-2xl font-bold">12 Fragen · von A2 bis C1</h3>
          <p className="mt-2 text-paper/65">Grammatik, Wortschatz, Redewendungen und zwei Hörfragen. Nach jeder Antwort siehst du die Erklärung auf Arabisch.</p>
          <div className="mt-5 flex flex-wrap gap-2 text-xs font-semibold text-paper/70">
            {['ca. 5 Minuten', 'Ton an für 2 Hörfragen', 'mit Kursempfehlung'].map((t) => (
              <span key={t} className="rounded-full border border-line px-3 py-1.5">{t}</span>
            ))}
          </div>
          <Magnetic href={`${LIVE}#test`} className="mt-7 w-full">Test starten →</Magnetic>
          <p className="mt-3 text-center text-xs text-paper/45">Ohne Anmeldung. Deine Antworten bleiben in deinem Browser.</p>
        </motion.div>
      </div>
    </section>
  )
}

/* ---------------- Ablauf ---------------- */

const steps = [
  ['Kostenlosen Test machen', '12 Fragen, ca. 5 Minuten. Nach jeder Antwort gibt es eine Erklärung auf Arabisch.', 'اعمل اختبار المستوى المجاني'],
  ['Platz anfragen', 'Wähle deinen Kurs im Formular. Dein Testergebnis wird automatisch mitgeschickt.', 'ابعت طلبك مع نتيجة الاختبار'],
  ['Hasan meldet sich', 'Persönlich, mit allen Details zu Termin und Zahlung.', 'حسن بيتواصل معك شخصياً'],
  ['Sprechen, sprechen, sprechen', '8 Termine in 4 Wochen, live über Zoom, mit direkter Korrektur.', 'منبلّش نحكي'],
]

function Steps() {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 70%', 'end 60%'] })
  return (
    <section className="mx-auto max-w-3xl px-5 py-28">
      <Heading kicker="So läuft es ab" de="In vier Schritten zum Sprechen" ar="كيف بتمشي الأمور؟" />
      <div ref={ref} className="relative">
        <div className="absolute bottom-2 left-[19px] top-2 w-[2px] bg-line" />
        <motion.div style={{ scaleY: scrollYProgress }} className="gold-bg absolute bottom-2 left-[19px] top-2 w-[2px] origin-top" />
        <ol className="space-y-12">
          {steps.map(([t, d, ar], i) => (
            <motion.li key={t} {...up()} className="relative pl-16">
              <span className="absolute left-0 top-0 grid size-10 place-items-center rounded-full border border-gold/50 bg-ink text-sm font-bold text-gold">{i + 1}</span>
              <p className="text-xs font-semibold text-paper/45">Schritt {i + 1}</p>
              <h3 className="mt-1 text-xl font-bold">{t}</h3>
              <p className="mt-2 text-paper/65">{d}</p>
              <Ar className="mt-1 text-sm text-gold-hi/80">{ar}</Ar>
            </motion.li>
          ))}
        </ol>
      </div>
    </section>
  )
}

/* ---------------- Kurse & Preise ---------------- */

const courses = [
  { lvl: 'A2/B1', type: 'Gruppe', t: 'Konversationskurs A2/B1', rows: [['Gruppe', 'max. 4 Personen'], ['Umfang', '8 Termine = 24 Unterrichtseinheiten, 4 Wochen'], ['Zeiten', 'Mo & Do, 17:45–20:00 Uhr'], ['Ort', 'live über Zoom'], ['Material', 'Kursmaterial als PDF mit Redemitteln']] },
  { lvl: 'B2/C1', type: 'Gruppe', t: 'Konversationskurs B2/C1', rows: [['Gruppe', 'max. 4 Personen'], ['Umfang', '8 Termine = 24 Unterrichtseinheiten, 4 Wochen'], ['Zeiten', 'Mo & Do, 20:45–23:00 Uhr'], ['Ort', 'live über Zoom'], ['Material', 'Kursmaterial als PDF mit Redemitteln']] },
  { lvl: 'A2–C1', type: '1:1', t: 'Einzelunterricht A2–C1', rows: [['Gruppe', 'nur du und Hasan'], ['Umfang', '8 Termine = 8 Stunden, 4 Wochen'], ['Zeiten', 'Di & Fr, Uhrzeit nach Absprache'], ['Ort', 'live über Zoom']] },
]

function Prices() {
  return (
    <section id="preise" className="mx-auto max-w-6xl px-5 py-28">
      <Heading kicker="Kurse & Preise" de="Alle Angebote auf einen Blick" ar="الكورسات والأسعار" />
      <motion.p {...up()} className="-mt-6 mb-10 text-paper/60">Jeder Kurs dauert 4 Wochen mit 2 Terminen pro Woche. Alle Uhrzeiten in deutscher Zeit.</motion.p>
      <div className="grid gap-5 md:grid-cols-3">
        {courses.map((c, i) => (
          <motion.article
            key={c.t}
            {...up(i * 0.12)}
            whileHover={{ y: -6 }}
            className={`flex flex-col rounded-3xl border p-7 ${i === 0 ? 'border-gold/60 bg-gradient-to-b from-gold/10 to-coal' : 'border-line bg-coal'}`}
          >
            <div className="flex gap-2 text-xs font-semibold">
              <span className="rounded-full bg-gold/15 px-3 py-1 text-gold-hi">{c.lvl}</span>
              <span className="rounded-full border border-line px-3 py-1 text-paper/60">{c.type}</span>
            </div>
            <h3 className="mt-5 text-xl font-bold">{c.t}</h3>
            <p className="mt-3"><span className="gold-text text-4xl font-extrabold">200 €</span> <span className="text-sm text-paper/55">für den ganzen Kurs</span></p>
            <dl className="mt-6 flex-1 divide-y divide-line text-sm">
              {c.rows.map(([k, v]) => (
                <div key={k} className="grid grid-cols-[5.5rem_1fr] gap-3 py-3">
                  <dt className="text-paper/45">{k}</dt>
                  <dd className="text-paper/85">{v}</dd>
                </div>
              ))}
            </dl>
            <Magnetic href="#anfrage" solid={i === 0} className="mt-6 w-full">Platz anfragen</Magnetic>
          </motion.article>
        ))}
      </div>
    </section>
  )
}

/* ---------------- B1-Online-Kurse ---------------- */

const b1Features = [
  ['8 Module', 'Grammatik (Teil 1) und Wortschatz (Teil 2)'],
  ['91 Übungen', 'Schritt für Schritt aufgebaut'],
  ['10 Übungstests', 'im telc-Format, 200 Lücken'],
  ['Arabische Erklärung', 'zu jeder einzelnen Lücke'],
  ['Prüfungsmodus', 'mit 20-Minuten-Timer und Punkten'],
  ['Spickzettel', 'zum Ausdrucken'],
]

const gapOptions = ['auf', 'über', 'für']

function GapExercise() {
  const [pick, setPick] = useState(null)
  const right = pick === 'über'
  return (
    <motion.div {...up(0.1)} className="rounded-[2rem] border border-line bg-ink p-7">
      <p className="text-sm font-semibold text-gold">Probier eine Lücke</p>
      <p className="mt-4 text-2xl font-bold leading-snug">
        Ich freue mich sehr{' '}
        <span className="relative inline-block min-w-20 border-b-2 border-gold/60 text-center">
          <AnimatePresence mode="wait">
            <motion.span
              key={pick ?? 'empty'}
              initial={{ y: 12, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: -12, opacity: 0 }}
              className={`inline-block ${pick ? (right ? 'text-emerald-400' : 'text-rose-400') : 'text-transparent'}`}
            >
              {pick ?? '___'}
            </motion.span>
          </AnimatePresence>
        </span>{' '}
        deine Nachricht.
      </p>
      <div className="mt-6 grid grid-cols-3 gap-3">
        {gapOptions.map((o, i) => (
          <motion.button
            key={o}
            whileTap={{ scale: 0.94 }}
            animate={pick === o && !right ? { x: [0, -8, 8, -5, 5, 0] } : { x: 0 }}
            transition={{ duration: 0.4 }}
            onClick={() => setPick(o)}
            className={`min-h-12 rounded-xl border px-3 font-semibold transition-colors ${
              pick === o ? (right ? 'border-emerald-400 bg-emerald-400/10' : 'border-rose-400 bg-rose-400/10') : 'border-line hover:border-gold'
            }`}
          >
            {String.fromCharCode(97 + i)}) {o}
          </motion.button>
        ))}
      </div>
      <AnimatePresence>
        {pick && (
          <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="overflow-hidden">
            <div className="mt-5 rounded-xl bg-coal p-4 text-sm">
              <p className="font-bold">{right ? 'Richtig! ✓' : 'Noch nicht – versuch es nochmal.'}</p>
              <Ar className="mt-1 text-paper/70">
                {right
                  ? 'sich freuen über: منفرح بشي صار أو وصل (متل رسالة وصلتك).'
                  : 'sich freuen auf: لشي لسا جاي بالمستقبل. هون الرسالة وصلت خلص.'}
              </Ar>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  )
}

function B1() {
  return (
    <section id="b1" className="border-y border-line bg-coal py-28">
      <div className="mx-auto max-w-6xl px-5">
        <Heading kicker="Online-Kurse · Erklärungen auf Arabisch" de="B1-Prüfungsvorbereitungskurse" ar="كورسات أونلاين للتحضير لامتحان B1، مع شرح بالعربي." />
        <div className="grid gap-8 lg:grid-cols-[1.3fr_1fr]">
          <motion.div {...up()} className="rounded-[2rem] border border-gold/40 bg-gradient-to-br from-gold/10 to-transparent p-7 md:p-9">
            <div className="flex flex-wrap items-center gap-3 text-xs font-semibold">
              <span className="rounded-full bg-gold/15 px-3 py-1 text-gold-hi">telc B1</span>
              <span className="text-paper/55">bald verfügbar · 29 € einmalig</span>
            </div>
            <h3 className="mt-4 text-3xl font-extrabold">Sprachbausteine B1</h3>
            <div className="mt-7 grid gap-x-6 gap-y-5 sm:grid-cols-2">
              {b1Features.map(([a, b], i) => (
                <motion.div key={a} {...up(i * 0.06)} className="border-l-2 border-gold/50 pl-4">
                  <p className="font-bold">{a}</p>
                  <p className="text-sm text-paper/60">{b}</p>
                </motion.div>
              ))}
            </div>
            <div className="mt-8 flex flex-wrap gap-3">
              <Magnetic href={`${LIVE}sprachbausteine-b1/`}>3 Gratis-Übungen testen</Magnetic>
              <Magnetic href={`${LIVE}kurs/`} solid={false}>Schon gekauft? Kurs öffnen</Magnetic>
            </div>
          </motion.div>
          <div className="flex flex-col gap-6">
            <GapExercise />
            <motion.div {...up(0.2)} className="rounded-[2rem] border border-line bg-ink p-7">
              <p className="text-xs font-semibold text-paper/55">telc B1 · bald · 79 € einmalig</p>
              <h3 className="mt-2 text-xl font-bold">B1-Prüfung bestehen</h3>
              <p className="mt-2 text-sm text-paper/65">Alle Prüfungsteile mit Lernplan und 3 Modelltests – der Kurs Sprachbausteine B1 ist enthalten.</p>
              <div className="mt-5 flex flex-wrap gap-3 text-sm font-semibold">
                <a href={`${LIVE}b1-pruefung/`} target="_blank" rel="noreferrer" className="text-gold hover:underline">Gratis-Übungen testen →</a>
                <a href="#anfrage" className="text-paper/70 hover:text-paper">Auf die Warteliste</a>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  )
}

/* ---------------- Zitat-Band ---------------- */

function Quote() {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const x = useTransform(scrollYProgress, [0, 1], ['8%', '-18%'])
  const words = 'Sprechen lernt man nur durch Sprechen.'.split(' ')
  return (
    <section ref={ref} className="overflow-hidden py-28 text-center">
      <h2 className="mx-auto max-w-5xl px-5 font-serif text-[clamp(2.6rem,7vw,6rem)] italic leading-[1.05]">
        {words.map((w, i) => (
          <motion.span
            key={i}
            initial={{ opacity: 0.12 }}
            whileInView={{ opacity: 1 }}
            viewport={{ margin: '-35% 0px -35% 0px' }}
            transition={{ duration: 0.5, delay: i * 0.08 }}
            className={`inline-block pr-[0.25em] ${w.startsWith('Sprechen') ? 'gold-text' : ''}`}
          >
            {w}
          </motion.span>
        ))}
      </h2>
      <Ar className="mt-5 text-xl text-paper/60">الحكي بيتعلّم بالحكي.</Ar>
      <motion.div style={{ x }} aria-hidden className="mt-14 flex w-max gap-10 whitespace-nowrap text-4xl font-extrabold text-paper/[0.06] md:text-6xl">
        {Array.from({ length: 3 }, () => 'Na, alles klar? · Sprechen · Redemittel · Umgangssprache · ').join('')}
      </motion.div>
    </section>
  )
}

/* ---------------- Über Hasan ---------------- */

function About() {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const y = useTransform(scrollYProgress, [0, 1], ['-8%', '8%'])
  return (
    <section id="hasan" ref={ref} className="mx-auto grid max-w-6xl items-center gap-12 px-5 py-28 md:grid-cols-2">
      <motion.div {...up()} className="overflow-hidden rounded-[2rem] border border-line">
        <motion.img style={{ y, scale: 1.18 }} src={laptopImg} alt="Hasan Zeino am Laptop beim Online-Unterricht" className="aspect-[4/5] w-full object-cover" />
      </motion.div>
      <div>
        <Heading kicker="Über Hasan" de="Ich habe Deutsch selbst gelernt." ar="أنا كمان تعلّمت الألماني كلغة أجنبية." />
        <motion.div {...up(0.1)} className="-mt-4 space-y-4 leading-relaxed text-paper/75">
          <p>Ich bin Hasan Zeino, Syrer aus Damaskus, und lebe in Bayern. Deutsch habe ich als Fremdsprache gelernt: in der Schule, in der Ausbildung, im Beruf und im Alltag mit Muttersprachlern.</p>
          <p>Deshalb kenne ich die Schwierigkeiten aus eigener Erfahrung, besonders beim Sprechen. In meinen Kursen übst du das Deutsch, das Menschen wirklich sprechen, und verlierst die Angst vor Fehlern.</p>
        </motion.div>
        <div className="mt-9 grid grid-cols-3 gap-4 border-y border-line py-6">
          {[[100, '+', 'Teilnehmende begleitet'], [241, 'K+', 'Follower auf Instagram'], [538, '+', 'Lern-Videos']].map(([n, s, l]) => (
            <div key={l}>
              <p className="gold-text text-3xl font-extrabold md:text-4xl"><Counter to={n} suffix={s} /></p>
              <p className="mt-1 text-xs text-paper/55">{l}</p>
            </div>
          ))}
        </div>
        <Magnetic href={IG} solid={false} className="mt-8">Hasan auf Instagram folgen ↗</Magnetic>
      </div>
    </section>
  )
}

/* ---------------- Redewendung ---------------- */

function Phrase() {
  const [msg, setMsg] = useState('')
  function speak() {
    try {
      const u = new SpeechSynthesisUtterance('Na, alles klar? Hey Sami, na, alles klar bei dir?')
      u.lang = 'de-DE'
      u.rate = 0.9
      window.speechSynthesis.cancel()
      window.speechSynthesis.speak(u)
    } catch {
      setMsg('Vorlesen wird in diesem Browser nicht unterstützt.')
    }
  }
  return (
    <section className="mx-auto max-w-6xl px-5 pb-28">
      <motion.div {...up()} className="relative overflow-hidden rounded-[2rem] border border-line bg-coal p-8 md:p-12">
        <motion.div aria-hidden animate={{ rotate: 360 }} transition={{ duration: 40, repeat: Infinity, ease: 'linear' }} className="absolute -right-24 -top-24 size-72 rounded-full border border-dashed border-gold/25" />
        <Kicker>Redewendung des Tages</Kicker>
        <p className="font-serif text-5xl italic md:text-7xl">„Na, alles klar?“</p>
        <Ar className="mt-3 text-xl text-gold-hi">كيفك؟ كل شي تمام؟</Ar>
        <p className="mt-5 text-paper/65"><span className="text-paper/45">Beispiel:</span> Hey Sami, na, alles klar bei dir?</p>
        <button onClick={speak} className="mt-7 inline-flex min-h-12 items-center gap-2 rounded-full border border-line px-5 font-semibold hover:border-gold">
          <motion.span animate={{ scale: [1, 1.25, 1] }} transition={{ duration: 1.6, repeat: Infinity }} className="text-gold">◉</motion.span>
          Anhören
        </button>
        {msg && <p className="mt-3 text-sm text-paper/55">{msg}</p>}
      </motion.div>
    </section>
  )
}

/* ---------------- FAQ ---------------- */

const faqs = [
  ['Welches Niveau brauche ich?', 'Die Gruppenkurse gibt es für A2/B1 und B2/C1, den Einzelunterricht für A2 bis C1. Wenn du unsicher bist, mach zuerst den kostenlosen Einstufungstest.', 'الكورسات الجماعية لمستوى A2/B1 و B2/C1، والدروس الفردية من A2 لـ C1. إذا مش متأكد، اعمل أول شي اختبار المستوى المجاني.'],
  ['Wie läuft der Unterricht ab?', 'Live und online über Zoom, 2× pro Woche, 4 Wochen lang. In der Gruppe seid ihr höchstens 4 Personen, so kommt jede Person viel zu Wort. Du bekommst Kursmaterial als PDF mit den wichtigsten Redemitteln.', 'مباشر وأونلاين على Zoom، مرتين بالأسبوع لمدة 4 أسابيع. بالمجموعة في 4 أشخاص بالكتير، لهيك كل واحد بياخد وقت كتير للحكي. وبتاخد مادة الكورس PDF فيها أهم العبارات.'],
  ['Was kostet ein Kurs?', 'Jeder Konversationskurs und der Einzelunterricht kosten 200 € für den ganzen Kurs. Die Online-Kurse kosten einmalig: „B1-Prüfung bestehen“ 79 € (inklusive Sprachbausteine B1), „Sprachbausteine B1“ allein 29 €.', 'كل كورس محادثة والدروس الفردية بـ 200 € للكورس كامل. الكورسات أونلاين مرة وحدة: «انجح بامتحان B1» بـ 79 € (مع كورس Sprachbausteine)، و«Sprachbausteine B1» لحاله بـ 29 €.'],
  ['Wann starten die nächsten Gruppen?', 'Die nächsten Termine und freien Plätze nennt dir Hasan persönlich, sobald du deine Anfrage geschickt hast.', 'حسن بيخبرك شخصياً بالمواعيد الجاية والأماكن الفاضية بعد ما تبعت طلبك.'],
  ['Wie bekomme ich die Online-Kurse?', 'Du bezahlst über Stripe und wirst danach sofort zum Kurs weitergeleitet. Auf einem anderen Gerät meldest du dich unter „Kurs-Login“ mit deiner E-Mail und deiner Belegnummer an – dort siehst du alle deine Kurse.', 'بتدفع عن طريق Stripe وبعدها بتنتقل فوراً للكورس. على جهاز تاني بتفوت من «دخول الكورس» بإيميلك ورقم الإيصال، وبتشوف كل كورساتك.'],
  ['Was ist im Online-Kurs „B1-Prüfung bestehen“?', 'Ein Selbstlernkurs für telc Deutsch B1 (Zertifikat Deutsch): Einstufungstest und Lernplan, Strategien und Übungen für Lesen, Sprachbausteine, Hören, Schreiben und Sprechen, 3 komplette Modelltests mit Punkten, ein KI-Sprechtrainer zum Üben der mündlichen Prüfung, Lernkarten und ein Spickzettel – mit arabischer Erklärung zu jeder Aufgabe. Der Kurs Sprachbausteine B1 ist enthalten. 3 Übungen kannst du kostenlos testen.', 'كورس تعلّم ذاتي لامتحان telc Deutsch B1: اختبار مستوى وخطة دراسة، استراتيجيات وتمارين لكل الأقسام، 3 امتحانات نموذجية كاملة، مدرّب محادثة بالذكاء الاصطناعي، بطاقات مفردات وملخّص — مع شرح بالعربي لكل سؤال. كورس Sprachbausteine داخل فيه. فيك تجرّب 3 تمارين ببلاش.'],
]

function Faq() {
  const [open, setOpen] = useState(0)
  return (
    <section id="faq" className="mx-auto max-w-3xl px-5 py-28">
      <Heading kicker="FAQ" de="Häufige Fragen" ar="أسئلة شائعة" />
      <div className="divide-y divide-line border-y border-line">
        {faqs.map(([q, a, ar], i) => (
          <motion.div key={q} {...up(i * 0.05)}>
            <button
              onClick={() => setOpen(open === i ? -1 : i)}
              aria-expanded={open === i}
              className="flex min-h-16 w-full items-center justify-between gap-4 py-5 text-left text-lg font-bold"
            >
              {q}
              <motion.span animate={{ rotate: open === i ? 45 : 0 }} className="grid size-8 shrink-0 place-items-center rounded-full border border-line text-gold">+</motion.span>
            </button>
            <AnimatePresence initial={false}>
              {open === i && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.4, ease }}
                  className="overflow-hidden"
                >
                  <p className="pb-2 leading-relaxed text-paper/75">{a}</p>
                  <Ar className="pb-6 leading-relaxed text-paper/50">{ar}</Ar>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        ))}
      </div>
      <p className="mt-8 text-paper/60">
        Deine Frage ist nicht dabei? Schreib Hasan auf{' '}
        <a href={IG} target="_blank" rel="noreferrer" className="font-semibold text-gold hover:underline">Instagram</a>.
      </p>
    </section>
  )
}

/* ---------------- Anfrage ---------------- */

function Request() {
  return (
    <section id="anfrage" className="px-5 pb-28">
      <motion.div
        initial={{ opacity: 0, scale: 0.94 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.9, ease }}
        className="relative mx-auto max-w-6xl overflow-hidden rounded-[2.5rem] border border-gold/40 bg-gradient-to-br from-gold/15 via-coal to-coal px-6 py-16 text-center md:py-24"
      >
        <div aria-hidden className="absolute left-1/2 top-0 size-[28rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-gold/25 blur-[120px]" />
        <div className="relative">
          <Kicker>Platz anfragen</Kicker>
          <h2 className="text-4xl font-extrabold tracking-tight md:text-6xl">
            Sichere dir <span className="gold-text font-serif font-normal italic">deinen Platz</span>
          </h2>
          <Ar className="mt-4 text-lg text-paper/65">احجز مكانك، بكل مجموعة 4 أماكن بس.</Ar>
          <p className="mx-auto mt-5 max-w-xl text-paper/70">
            Schick deine Anfrage. Hasan meldet sich persönlich mit allen Details zu Termin und Zahlung. Jede Gruppe hat höchstens 4 Plätze.
          </p>
          <div className="mt-6 flex justify-center gap-2" aria-label="4 Plätze pro Gruppe">
            {[0, 1, 2, 3].map((i) => (
              <motion.span
                key={i}
                initial={{ scale: 0 }}
                whileInView={{ scale: 1 }}
                viewport={{ once: true }}
                transition={{ type: 'spring', stiffness: 300, damping: 14, delay: 0.4 + i * 0.12 }}
                className="grid size-11 place-items-center rounded-full border border-gold/60 bg-ink text-gold"
              >
                ●
              </motion.span>
            ))}
          </div>
          <div className="mt-10 flex flex-wrap justify-center gap-3">
            <Magnetic href={`${LIVE}#anfrage`}>Anfrage senden →</Magnetic>
            <Magnetic href={IG} solid={false}>Instagram · @deutsch.mit.hasan</Magnetic>
          </div>
          <p className="mt-5 text-sm text-paper/55">oder per E-Mail: <span className="font-semibold text-paper/80">info@hasanzeino.de</span></p>
        </div>
      </motion.div>
    </section>
  )
}

function Footer() {
  return (
    <footer className="border-t border-line">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-5 py-10 md:flex-row md:items-center md:justify-between">
        <div>
          <p className="text-lg font-extrabold">deutsch<span className="text-gold">.</span>mit<span className="text-gold">.</span>hasan</p>
          <p className="mt-1 max-w-sm text-sm text-paper/55">Konversationskurse und Online-Kurse für Arabischsprachige, die Deutsch sprechen wollen.</p>
        </div>
        <ul className="flex flex-wrap gap-5 text-sm text-paper/65">
          {[['Impressum & Datenschutz', 'https://hasan-zeino.systeme.io/legal-pages'], ['Kurs-Login', `${LIVE}kurs/`], ['Instagram', IG], ['TikTok', 'https://www.tiktok.com/@deutsch_mit_hasan'], ['Facebook', 'https://www.facebook.com/profile.php?id=100095408983143']].map(([l, h]) => (
            <li key={l}><a href={h} target="_blank" rel="noreferrer" className="hover:text-gold">{l}</a></li>
          ))}
        </ul>
      </div>
      <p className="pb-8 text-center text-xs text-paper/40">© 2026 Hasan Zeino · deutsch.mit.hasan</p>
    </footer>
  )
}

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <div className="grain" aria-hidden />
      <ScrollBar />
      <Header />
      <main>
        <Hero />
        <Facts />
        <Paths />
        <Test />
        <Steps />
        <Prices />
        <B1 />
        <Quote />
        <About />
        <Phrase />
        <Faq />
        <Request />
      </main>
      <Footer />
    </MotionConfig>
  )
}
