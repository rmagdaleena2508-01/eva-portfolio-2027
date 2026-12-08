// Smooth, weighted scrolling for mouse wheels and trackpads (the feel of madeforcollab.com, written from scratch).
// The wheel sets a target; each frame the page glides a share of the way there, so scrolling eases to a stop.
// Touch screens, keyboards and reduced-motion visitors keep the browser's own scrolling.
(() => {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches || !matchMedia('(pointer: fine)').matches) return
  const root = document.documentElement
  root.classList.add('smooth')
  const ease = 0.1 // share of the remaining distance covered each frame (at 60fps)
  let target = scrollY, current = scrollY, running = false, last = 0

  const max = () => root.scrollHeight - innerHeight
  const clamp = v => Math.max(0, Math.min(max(), v))

  function frame (now) {
    const dt = last ? Math.min(64, now - last) : 16.7
    last = now
    current += (target - current) * (1 - Math.pow(1 - ease, dt / 16.7))
    if (Math.abs(target - current) < 0.5) current = target
    scrollTo(0, current)
    if (current !== target) requestAnimationFrame(frame)
    else { running = false; last = 0 }
  }
  function go (y) {
    if (!running) { current = scrollY; target = scrollY }
    target = clamp(y)
    if (!running) { running = true; requestAnimationFrame(frame) }
  }

  // inner boxes that scroll on their own (an open menu, say) keep their native scrolling
  function scrollsInside (el, dy) {
    for (; el && el !== document.body && el !== root; el = el.parentElement) {
      const s = getComputedStyle(el).overflowY
      if ((s === 'auto' || s === 'scroll') && el.scrollHeight > el.clientHeight) {
        if ((dy > 0 && el.scrollTop + el.clientHeight < el.scrollHeight - 1) || (dy < 0 && el.scrollTop > 0)) return true
      }
    }
    return false
  }

  addEventListener('wheel', e => {
    if (e.ctrlKey || e.defaultPrevented) return // pinch zoom
    if (Math.abs(e.deltaX) > Math.abs(e.deltaY)) return
    if (scrollsInside(e.target, e.deltaY)) return
    e.preventDefault()
    const dy = e.deltaMode === 1 ? e.deltaY * 40 : e.deltaMode === 2 ? e.deltaY * innerHeight : e.deltaY
    go((running ? target : scrollY) + dy)
  }, { passive: false })

  // keyboard, scrollbar drags and find-in-page move the page natively; follow them instead of fighting them
  addEventListener('scroll', () => { if (!running) { target = current = scrollY } }, { passive: true })
  addEventListener('resize', () => { target = clamp(target) })

  // in-page links glide to their section, honouring its scroll-margin-top
  document.addEventListener('click', e => {
    const a = e.target.closest('a[href^="#"]')
    if (!a || e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey) return
    const id = a.getAttribute('href').slice(1)
    const el = id && document.getElementById(id)
    if (!el) return
    e.preventDefault()
    const m = parseFloat(getComputedStyle(el).scrollMarginTop) || 0
    go(scrollY + el.getBoundingClientRect().top - m)
    history.pushState(null, '', '#' + id)
  })
})()
