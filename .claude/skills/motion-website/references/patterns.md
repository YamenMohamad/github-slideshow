# Motion patterns (motion/react)

Working versions of all of these are in `hasan-site/src/App.jsx`.

```jsx
import { AnimatePresence, MotionConfig, animate, motion, useInView,
  useMotionValue, useScroll, useSpring, useTransform } from 'motion/react'

const ease = [0.22, 1, 0.36, 1]

// Reveal on scroll — spread onto any motion element: <motion.div {...up(i * 0.1)} />
const up = (delay = 0) => ({
  initial: { opacity: 0, y: 40 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: '-60px' },
  transition: { duration: 0.7, ease, delay },
})

// Scroll progress bar (origin-right for RTL pages)
function ScrollBar() {
  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 30 })
  return <motion.div style={{ scaleX }} className="fixed inset-x-0 top-0 z-50 h-[3px] origin-left bg-gold" />
}

// Magnetic button
function Magnetic({ href, children }) {
  const ref = useRef(null)
  const x = useMotionValue(0), y = useMotionValue(0)
  const sx = useSpring(x, { stiffness: 220, damping: 15 }), sy = useSpring(y, { stiffness: 220, damping: 15 })
  return (
    <motion.a ref={ref} href={href} style={{ x: sx, y: sy }} whileTap={{ scale: 0.95 }}
      onMouseMove={(e) => { const r = ref.current.getBoundingClientRect()
        x.set((e.clientX - r.left - r.width / 2) * 0.3); y.set((e.clientY - r.top - r.height / 2) * 0.3) }}
      onMouseLeave={() => { x.set(0); y.set(0) }}>{children}</motion.a>
  )
}

// Word-by-word headline (each word slides up out of a clipped box)
{words.map((w, i) => (
  <span key={w} className="inline-block overflow-hidden pb-2 align-bottom">
    <motion.span initial={{ y: '110%' }} animate={{ y: 0 }}
      transition={{ duration: 0.9, ease, delay: 0.4 + i * 0.12 }} className="inline-block">{w}</motion.span>
  </span>
))}

// Strike-through a word, then reveal the replacement
<span className="relative inline-block">lernen
  <motion.span initial={{ scaleX: 0 }} animate={{ scaleX: 1 }} transition={{ delay: 1.1, duration: 0.7, ease }}
    className="absolute inset-x-[-4px] top-[52%] h-[0.09em] origin-left bg-gold" />
</span>

// Rotating captions
<AnimatePresence mode="wait">
  <motion.div key={i} initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }}>…</motion.div>
</AnimatePresence>   // setInterval(() => setI(n => (n + 1) % items.length), 3200)

// Parallax inside a section
const ref = useRef(null)
const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
const y = useTransform(scrollYProgress, [0, 1], ['-8%', '8%'])   // <motion.img style={{ y, scale: 1.18 }} />

// Timeline line that fills while scrolling
const { scrollYProgress } = useScroll({ target: ref, offset: ['start 70%', 'end 60%'] })
<motion.div style={{ scaleY: scrollYProgress }} className="absolute left-[19px] top-2 bottom-2 w-[2px] origin-top bg-gold" />

// 3D tilt card: rotateX/rotateY springs set from pointer position, style={{ rotateX, rotateY, transformPerspective: 900 }}

// Count-up number
function Counter({ to, suffix = '' }) {
  const ref = useRef(null); const inView = useInView(ref, { once: true }); const [v, setV] = useState(0)
  useEffect(() => { if (!inView) return
    const c = animate(0, to, { duration: 1.6, ease, onUpdate: n => setV(Math.round(n)) }); return () => c.stop() }, [inView, to])
  return <span ref={ref}>{v}{suffix}</span>
}

// Accordion body
<AnimatePresence initial={false}>{open && (
  <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="overflow-hidden">…</motion.div>
)}</AnimatePresence>

// Shake on wrong answer
<motion.button animate={wrong ? { x: [0, -8, 8, -5, 5, 0] } : { x: 0 }} transition={{ duration: 0.4 }} />

// Endless marquee: duplicate the row, animate x 0% → -50% (RTL: → 50%), repeat: Infinity, ease: 'linear'
```
