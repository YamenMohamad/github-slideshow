import { useRef } from 'react'
import {
  MotionConfig,
  motion,
  useMotionValue,
  useScroll,
  useSpring,
  useTransform,
} from 'motion/react'

const ease = [0.22, 1, 0.36, 1]

/* ---------- شريط تقدّم السكرول ---------- */
function ScrollProgress() {
  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 30 })
  return (
    <motion.div
      style={{ scaleX }}
      className="fixed inset-x-0 top-0 z-50 h-[3px] origin-right bg-gold"
    />
  )
}

/* ---------- زر مغناطيسي ---------- */
function MagneticButton({ children, href, variant = 'solid' }) {
  const ref = useRef(null)
  const x = useMotionValue(0)
  const y = useMotionValue(0)
  const sx = useSpring(x, { stiffness: 200, damping: 15 })
  const sy = useSpring(y, { stiffness: 200, damping: 15 })

  function onMove(e) {
    const r = ref.current.getBoundingClientRect()
    x.set((e.clientX - (r.left + r.width / 2)) * 0.35)
    y.set((e.clientY - (r.top + r.height / 2)) * 0.35)
  }
  function onLeave() {
    x.set(0)
    y.set(0)
  }

  const styles =
    variant === 'solid'
      ? 'bg-gold text-ink hover:bg-gold-soft'
      : 'border border-sand/25 text-sand hover:border-gold hover:text-gold'

  return (
    <motion.a
      ref={ref}
      href={href}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      style={{ x: sx, y: sy }}
      whileTap={{ scale: 0.94 }}
      className={`inline-flex items-center gap-2 rounded-full px-7 py-3.5 text-base font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold ${styles}`}
    >
      {children}
    </motion.a>
  )
}

/* ---------- عنوان قسم يظهر مع السكرول ---------- */
function SectionTitle({ kicker, title }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.7, ease }}
      className="mb-14"
    >
      <p className="mb-3 text-sm tracking-widest text-gold">{kicker}</p>
      <h2 className="font-display text-4xl leading-tight md:text-6xl">{title}</h2>
    </motion.div>
  )
}

/* ---------- الشريط العلوي ---------- */
function Nav() {
  const links = [
    ['خدماتنا', '#services'],
    ['أعمالنا', '#work'],
    ['تواصل معنا', '#contact'],
  ]
  return (
    <motion.header
      initial={{ y: -40, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease, delay: 0.2 }}
      className="fixed inset-x-0 top-0 z-40 backdrop-blur-md"
    >
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-6 py-5">
        <a href="#" className="flex items-center gap-2 font-display text-2xl">
          <span className="inline-block size-3 rounded-full bg-gold shadow-[0_0_20px_#d4a94f]" />
          نور
        </a>
        <ul className="hidden gap-8 text-sm text-sand/70 sm:flex">
          {links.map(([label, href]) => (
            <li key={href}>
              <a href={href} className="transition-colors hover:text-gold">
                {label}
              </a>
            </li>
          ))}
        </ul>
        <a href="#contact" className="rounded-full border border-gold/40 px-4 py-1.5 text-sm text-gold sm:hidden">
          تواصل
        </a>
      </nav>
    </motion.header>
  )
}

/* ---------- Hero ---------- */
function Hero() {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const orbY = useTransform(scrollYProgress, [0, 1], ['0%', '60%'])
  const textY = useTransform(scrollYProgress, [0, 1], ['0%', '30%'])
  const fade = useTransform(scrollYProgress, [0, 0.8], [1, 0])

  const words = ['نصمّم', 'تجارب', 'تُضيء', 'علامتك']

  return (
    <section ref={ref} className="relative flex min-h-svh items-center overflow-hidden">
      {/* خلفية parallax */}
      <motion.div style={{ y: orbY }} aria-hidden className="absolute inset-0">
        <div className="absolute -top-40 left-1/2 size-[42rem] -translate-x-1/2 rounded-full bg-gold/20 blur-[120px]" />
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 60, repeat: Infinity, ease: 'linear' }}
          className="absolute left-1/2 top-1/2 size-[36rem] -translate-x-1/2 -translate-y-1/2 rounded-full border border-gold/10"
        >
          <span className="absolute -top-1.5 left-1/2 size-3 rounded-full bg-gold" />
        </motion.div>
      </motion.div>

      <motion.div style={{ y: textY, opacity: fade }} className="relative mx-auto w-full max-w-6xl px-6 pt-24">
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3, duration: 1 }}
          className="mb-6 text-sm tracking-widest text-gold"
        >
          استوديو تصميم · عمّان
        </motion.p>

        <h1 className="font-display text-5xl leading-[1.25] sm:text-7xl md:text-8xl">
          {words.map((w, i) => (
            <span key={w} className="inline-block overflow-hidden pb-2 align-bottom">
              <motion.span
                initial={{ y: '110%' }}
                animate={{ y: 0 }}
                transition={{ duration: 0.9, ease, delay: 0.4 + i * 0.12 }}
                className={`inline-block ${i === 2 ? 'text-gold' : ''}`}
              >
                {w}
              </motion.span>
              {i < words.length - 1 && ' '}
            </span>
          ))}
        </h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease, delay: 1.1 }}
          className="mt-8 max-w-xl text-lg leading-relaxed text-sand/70"
        >
          هويات بصرية، مواقع تفاعلية، ومنتجات رقمية مصمّمة بعناية — لتترك أثراً يدوم.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease, delay: 1.3 }}
          className="mt-10 flex flex-wrap gap-4"
        >
          <MagneticButton href="#contact">ابدأ مشروعك ←</MagneticButton>
          <MagneticButton href="#work" variant="ghost">
            شاهد أعمالنا
          </MagneticButton>
        </motion.div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 text-xs text-sand/40"
      >
        <motion.span
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.8, repeat: Infinity }}
          className="block"
        >
          ↓ مرّر للأسفل
        </motion.span>
      </motion.div>
    </section>
  )
}

/* ---------- الخدمات ---------- */
const services = [
  { n: '٠١', t: 'الهوية البصرية', d: 'شعارات وأنظمة بصرية متكاملة تعبّر عن روح علامتك.' },
  { n: '٠٢', t: 'تصميم المواقع', d: 'مواقع سريعة وتفاعلية بحركات ناعمة وتجربة سلسة.' },
  { n: '٠٣', t: 'تصميم التطبيقات', d: 'واجهات واضحة تُسهّل حياة المستخدم من أول لمسة.' },
  { n: '٠٤', t: 'الموشن والمحتوى', d: 'أنيميشن وفيديوهات قصيرة تجعل علامتك حيّة.' },
]

function Services() {
  return (
    <section id="services" className="mx-auto max-w-6xl scroll-mt-20 px-6 py-32">
      <SectionTitle kicker="خدماتنا" title="كل ما تحتاجه لتلمع" />
      <div className="grid gap-5 sm:grid-cols-2">
        {services.map((s, i) => (
          <motion.article
            key={s.t}
            initial={{ opacity: 0, y: 60 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.7, ease, delay: (i % 2) * 0.12 }}
            whileHover={{ y: -6 }}
            className="group relative overflow-hidden rounded-3xl border border-sand/10 bg-coal p-8"
          >
            <div className="absolute -left-20 -top-20 size-48 rounded-full bg-gold/0 blur-3xl transition-colors duration-500 group-hover:bg-gold/25" />
            <span className="font-display text-sm text-gold">{s.n}</span>
            <h3 className="mt-6 font-display text-2xl md:text-3xl">{s.t}</h3>
            <p className="mt-3 leading-relaxed text-sand/60">{s.d}</p>
          </motion.article>
        ))}
      </div>
    </section>
  )
}

/* ---------- الأعمال ---------- */
const works = [
  { t: 'قهوة سِراج', c: 'هوية بصرية', g: 'from-[#3b2414] via-[#8a5a2b] to-[#d4a94f]', l: 'س' },
  { t: 'منصّة مدى', c: 'موقع تفاعلي', g: 'from-[#0f1d2b] via-[#1f4e6b] to-[#7cc4d8]', l: 'م' },
  { t: 'عطور ليان', c: 'تغليف وموشن', g: 'from-[#2a1020] via-[#7a2e55] to-[#e9a6c4]', l: 'ل' },
  { t: 'تطبيق دار', c: 'تصميم تطبيق', g: 'from-[#13201a] via-[#2f5d45] to-[#a8d5a2]', l: 'د' },
]

function Work() {
  return (
    <section id="work" className="mx-auto max-w-6xl scroll-mt-20 px-6 py-32">
      <SectionTitle kicker="أعمالنا" title="مشاريع نفخر بها" />
      <div className="grid gap-6 md:grid-cols-2">
        {works.map((w, i) => (
          <motion.a
            key={w.t}
            href="#contact"
            initial={{ opacity: 0, y: 80 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.8, ease, delay: (i % 2) * 0.15 }}
            className={`group block ${i % 2 ? 'md:mt-24' : ''}`}
          >
            <div className="overflow-hidden rounded-3xl">
              <motion.div
                whileHover={{ scale: 1.06 }}
                transition={{ duration: 0.6, ease }}
                className={`relative flex aspect-[4/3] items-center justify-center bg-gradient-to-br ${w.g}`}
              >
                <span className="font-display text-[9rem] text-white/85 mix-blend-overlay">{w.l}</span>
              </motion.div>
            </div>
            <div className="mt-5 flex items-baseline justify-between">
              <h3 className="font-display text-2xl transition-colors group-hover:text-gold">{w.t}</h3>
              <span className="text-sm text-sand/50">{w.c}</span>
            </div>
          </motion.a>
        ))}
      </div>
    </section>
  )
}

/* ---------- شريط متحرك ---------- */
function Marquee() {
  const items = ['هوية', 'مواقع', 'تطبيقات', 'موشن', 'تغليف', 'محتوى']
  const row = [...items, ...items]
  return (
    <div className="overflow-hidden border-y border-sand/10 py-6" aria-hidden>
      <motion.div
        animate={{ x: ['0%', '50%'] }}
        transition={{ duration: 25, repeat: Infinity, ease: 'linear' }}
        className="flex w-max gap-12 font-display text-3xl text-sand/30 md:text-5xl"
      >
        {row.map((t, i) => (
          <span key={i} className="flex items-center gap-12">
            {t} <span className="text-gold">✦</span>
          </span>
        ))}
      </motion.div>
    </div>
  )
}

/* ---------- تواصل ---------- */
function Contact() {
  return (
    <section id="contact" className="relative scroll-mt-20 overflow-hidden px-6 py-40 text-center">
      <div aria-hidden className="absolute left-1/2 top-1/2 size-[30rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-gold/15 blur-[120px]" />
      <motion.div
        initial={{ opacity: 0, scale: 0.92 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.9, ease }}
        className="relative mx-auto max-w-3xl"
      >
        <p className="mb-4 text-sm tracking-widest text-gold">تواصل معنا</p>
        <h2 className="font-display text-5xl leading-tight md:text-7xl">
          عندك فكرة؟ <br />
          <span className="text-gold">خلّينا نضيئها.</span>
        </h2>
        <p className="mx-auto mt-6 max-w-md text-sand/60">
          احكيلنا عن مشروعك، ونرجعلك خلال ٢٤ ساعة.
        </p>
        <div className="mt-10 flex justify-center">
          <MagneticButton href="mailto:hello@example.com">راسلنا الآن ✉</MagneticButton>
        </div>
      </motion.div>
    </section>
  )
}

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <div className="grain" aria-hidden />
      <ScrollProgress />
      <Nav />
      <main>
        <Hero />
        <Marquee />
        <Services />
        <Work />
        <Contact />
      </main>
      <footer className="border-t border-sand/10 px-6 py-8 text-center text-sm text-sand/40">
        © ٢٠٢٦ استوديو نور · صُمّم بحب
      </footer>
    </MotionConfig>
  )
}
