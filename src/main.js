// Tiny progressive enhancements. The page works fully without JS.
document.documentElement.classList.add('js')

/* Theme toggle with a circular reveal (View Transitions API when available). */
const root = document.documentElement
const toggle = document.getElementById('theme-toggle')
const syncPressed = () => toggle?.setAttribute('aria-pressed', String(root.classList.contains('dark')))
syncPressed()

toggle?.addEventListener('click', (e) => {
  const apply = () => {
    const dark = root.classList.toggle('dark')
    try { localStorage.setItem('theme', dark ? 'dark' : 'light') } catch {}
    syncPressed()
  }
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches
  if (!document.startViewTransition || reduce) return apply()

  const { clientX: x, clientY: y } = e
  const r = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y))
  document.startViewTransition(apply).ready.then(() => {
    root.animate(
      { clipPath: [`circle(0 at ${x}px ${y}px)`, `circle(${r}px at ${x}px ${y}px)`] },
      { duration: 550, easing: 'cubic-bezier(.22,1,.36,1)', pseudoElement: '::view-transition-new(root)' },
    )
  })
})

/* Follow the system theme until the visitor picks one. */
matchMedia('(prefers-color-scheme: dark)').addEventListener('change', (e) => {
  try { if (localStorage.getItem('theme')) return } catch {}
  root.classList.toggle('dark', e.matches)
  syncPressed()
})

/* Highlight the current section in the side index. */
const links = new Map([...document.querySelectorAll('[data-spy]')].map((a) => [a.dataset.spy, a]))
const spy = new IntersectionObserver(
  (entries) => {
    for (const en of entries) {
      if (!en.isIntersecting) continue
      links.forEach((a) => a.removeAttribute('aria-current'))
      links.get(en.target.id)?.setAttribute('aria-current', 'true')
    }
  },
  { rootMargin: '-40% 0px -55% 0px' },
)
links.forEach((_, id) => { const s = document.getElementById(id); if (s) spy.observe(s) })

/* Reveal fallback for browsers without CSS scroll-driven animations. */
if (!CSS.supports('animation-timeline: view()')) {
  const io = new IntersectionObserver(
    (entries) => entries.forEach((en) => { if (en.isIntersecting) { en.target.classList.add('is-visible'); io.unobserve(en.target) } }),
    { rootMargin: '0px 0px -8% 0px' },
  )
  document.querySelectorAll('.reveal').forEach((el) => io.observe(el))
}

/* Animated scrolling for in-page links (nav index, brand, "Back to top").
   Custom easing + duration so it feels the same in every browser. */
const easeInOutCubic = (t) => (t < 0.5 ? 4 * t * t * t : 1 - (-2 * t + 2) ** 3 / 2)
let scrollAnim = 0

function animateScrollTo(targetY) {
  cancelAnimationFrame(scrollAnim)
  const startY = scrollY
  const distance = targetY - startY
  // Longer trips take a bit longer, capped so it never feels sluggish.
  const duration = Math.min(1100, 450 + Math.abs(distance) * 0.15)
  const start = performance.now()
  const step = (now) => {
    const t = Math.min(1, (now - start) / duration)
    scrollTo({ top: startY + distance * easeInOutCubic(t), behavior: 'instant' })
    if (t < 1) scrollAnim = requestAnimationFrame(step)
  }
  scrollAnim = requestAnimationFrame(step)
}

// Stop the animation if the visitor scrolls manually.
for (const ev of ['wheel', 'touchstart', 'keydown']) addEventListener(ev, () => cancelAnimationFrame(scrollAnim), { passive: true })

document.addEventListener('click', (e) => {
  const link = e.target.closest('a[href^="#"]')
  if (!link || e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return
  const id = link.getAttribute('href').slice(1)
  const target = id ? document.getElementById(id) : null
  if (!target) return
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return // let the browser jump

  e.preventDefault()
  const offset = parseFloat(getComputedStyle(target).scrollMarginTop) || parseFloat(getComputedStyle(root).scrollPaddingTop) || 0
  const y = id === 'top' ? 0 : target.getBoundingClientRect().top + scrollY - offset
  animateScrollTo(Math.max(0, y))
  history.pushState(null, '', `#${id}`)
  // Keep keyboard/screen-reader focus in sync without a second jump.
  if (id === 'main' || !target.hasAttribute('tabindex')) target.setAttribute('tabindex', '-1')
  target.focus({ preventScroll: true })
})
