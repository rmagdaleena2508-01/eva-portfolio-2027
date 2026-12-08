  // ruler: tick every 50px, number every 100px. Ticks start off-screen on the left so a shift never shows a gap.
  const ruler = document.getElementById('ruler')
  let h = ''
  for (let x = -600; x <= 3000; x += 50) {
    const major = x % 100 === 0
    h += `<span class="tick ${major ? 'major' : 'minor'}" style="left:${x}px"></span>`
    if (major && x >= 0) h += `<span class="num" style="left:${x}px">${x}</span>`
  }
  ruler.innerHTML = `<div class="track">${h}</div>`

  // the ruler slides with the pointer at one fifth of its speed, like a measuring tape following you
  const track = ruler.firstElementChild
  if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
    addEventListener('pointermove', e => {
      track.style.transform = `translateX(${Math.round((e.clientX - innerWidth / 2) * 0.2)}px)`
    }, { passive: true })
  }

  // Dublin live time
  const fmt = new Intl.DateTimeFormat('en-US', { timeZone: 'Europe/Dublin', hour: 'numeric', minute: '2-digit', second: '2-digit', hour12: true })
  const t = document.getElementById('time')
  const tick = () => { t.textContent = fmt.format(new Date()) }
  tick(); setInterval(tick, 1000)

  // keep the hello and headline where the reference puts them, even when our longer line wraps to 3 lines
  const line = document.querySelector('.line'), body = document.querySelector('.body')
  const pin = () => {
    const lh = parseFloat(getComputedStyle(line).lineHeight)
    // measure the masks, not the words inside them: the words move during the opening animation
    const tops = new Set([...line.querySelectorAll('.mask:not(:has(.pic))')].map(e => Math.round(e.getBoundingClientRect().top / 8)))
    const extra = Math.max(0, tops.size - 2)
    body.style.setProperty('--spare', Math.max(0, 110 - extra * lh) + 'px')
  }
  // the headline's outer box: left edge of its widest line to right edge. Later sections use the same column.
  const setCol = () => {
    const boxes = [...line.querySelectorAll('.mask:not(.photo)')].map(m => m.getBoundingClientRect())
    const left = Math.min(...boxes.map(b => b.left)), right = Math.max(...boxes.map(b => b.right))
    document.documentElement.style.setProperty('--col', Math.round(right - left) + 'px')
  }
  // start the opening sequence once the fonts are in (like the reference), or after 3.5s at most
  const go = () => document.documentElement.classList.add('go')
  document.fonts.ready.then(() => { pin(); setCol(); go() })
  setTimeout(go, 3500)

  // Experience, two different motions:
  // 1. The hand-drawn squares draw themselves whenever they come into view, scrolling down or up.
  //    Once a square leaves the screen it is wiped, so it draws again next time.
  // 2. The line below a square is drawn by the scroll, once: it waits until that square has
  //    finished drawing the first time, then follows the scroll down (the pen tip sits at 75% of
  //    the screen height and eases towards it). Once drawn, it stays drawn.
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches
  const marks = document.querySelectorAll('.jobMark')
  if (calm || !('IntersectionObserver' in window)) marks.forEach(el => { el.classList.add('drawn'); el._ready = true })
  else {
    const io = new IntersectionObserver(entries => {
      for (const e of entries) {
        const m = e.target
        if (e.intersectionRatio >= 0.6 && !m.classList.contains('drawn')) {
          m.classList.add('drawn')
          // the square takes 1.25s (first pass, then the lighter second pass); its line may start after that
          if (!m._ready) setTimeout(() => { m._ready = true; ask() }, 1250)
        } else if (!e.isIntersecting) m.classList.remove('drawn')
      }
    }, { threshold: [0, 0.6] })
    marks.forEach(el => io.observe(el))
  }

  const threads = [...document.querySelectorAll('.thread')].map(svg => ({ svg, ink: svg.querySelector('.ink'), mark: svg.closest('.jobSide')?.querySelector('.jobMark'), goal: 0, shown: -1 }))
  let queued = false
  function ask () { if (!queued && threads.length && !calm) { queued = true; requestAnimationFrame(paint) } }
  function paint () {
    queued = false
    let moving = false
    for (const t of threads) {
      const r = t.svg.getBoundingClientRect()
      if (!r.height) continue
      if (t.mark?._ready) t.goal = Math.max(t.goal, Math.min(1, Math.max(0, (innerHeight * 0.75 - r.top) / r.height)))
      let next = t.shown < 0 ? t.goal : t.shown + (t.goal - t.shown) * 0.12
      if (Math.abs(t.goal - next) < 0.002) next = t.goal; else moving = true
      if (next !== t.shown) { t.shown = next; t.ink.style.strokeDashoffset = 1 - next }
    }
    if (moving) ask()
  }
  addEventListener('scroll', ask, { passive: true })
  addEventListener('resize', ask)
  ask()

  // Tech stack flower: spins like a pinwheel when the cursor brushes past it. The cursor's sideways
  // speed around the flower gives it a push; friction slows it down again. Nothing moves with reduced motion.
  const spinner = document.querySelector('.spinner')
  if (spinner && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
    let angle = 0, speed = 0, running = false, lastX = null, lastY = null, lastT = 0
    const step = () => {
      angle += speed; speed *= 0.965 // friction
      spinner.style.transform = `rotate(${angle.toFixed(2)}deg)`
      if (Math.abs(speed) > 0.02) requestAnimationFrame(step); else running = false
    }
    addEventListener('pointermove', e => {
      const now = performance.now(), dt = Math.max(8, now - lastT)
      if (lastX !== null && dt < 100) {
        const r = spinner.getBoundingClientRect(), cx = r.left + r.width / 2, cy = r.top + r.height / 2
        const rx = e.clientX - cx, ry = e.clientY - cy, dist = Math.hypot(rx, ry), reach = r.width * 1.6
        if (dist < reach) {
          const vx = (e.clientX - lastX) / dt, vy = (e.clientY - lastY) / dt   // cursor speed, px per ms
          const torque = (rx * vy - ry * vx) / (dist || 1)                      // sideways part of that speed, around the centre
          speed = Math.max(-40, Math.min(40, speed + torque * 6 * (1 - dist / reach)))
          if (!running) { running = true; requestAnimationFrame(step) }
        }
      }
      lastX = e.clientX; lastY = e.clientY; lastT = now
    }, { passive: true })
    // Phones have no cursor to brush past it, so a tap flicks it, and scrolling past it gives it a gentle turn.
    const kick = v => { speed = Math.max(-40, Math.min(40, speed + v)); if (!running) { running = true; requestAnimationFrame(step) } }
    spinner.closest('h2').addEventListener('click', () => kick(22))
    if (matchMedia('(hover: none)').matches) {
      let lastScroll = scrollY
      addEventListener('scroll', () => {
        const dy = scrollY - lastScroll; lastScroll = scrollY
        const r = spinner.getBoundingClientRect()
        if (r.bottom > 0 && r.top < innerHeight && Math.abs(dy) > 1) kick(Math.max(-6, Math.min(6, dy * 0.12)))
      }, { passive: true })
    }
  }

  // Scroll motion, all once-only and skipped with reduced motion:
  // 1. section titles rise in word by word, with the hero headline's easing
  // 2. each tech stack row's tiles come in one after another
  // 5. the footer painting rises a little slower than the page, so the cliffs seem to lift out of the sky
  if (!matchMedia('(prefers-reduced-motion: reduce)').matches && 'IntersectionObserver' in window) {
    const once = (els, threshold, cb) => {
      const io = new IntersectionObserver(entries => { for (const e of entries) if (e.isIntersecting) { cb(e.target); io.unobserve(e.target) } }, { threshold })
      els.forEach(el => io.observe(el))
    }
    const titles = [...document.querySelectorAll('.secTitle')]
    titles.forEach(t => {
      let i = 0
      for (const node of [...t.childNodes]) {
        const marker = document.createTextNode('')
        node.before(marker)
        const pieces = node.nodeType === 3 ? node.textContent.split(/(\s+)/) : [node]
        const frag = document.createDocumentFragment()
        for (const p of pieces) {
          if (typeof p === 'string' && (!p || /^\s+$/.test(p))) { if (p) frag.append(p); continue }
          const tw = document.createElement('span'), ti = document.createElement('span')
          tw.className = 'tw'; ti.className = 'ti'; ti.style.setProperty('--i', i++)
          ti.append(p); tw.append(ti); frag.append(tw)
        }
        if (node.nodeType === 3) node.remove()
        marker.replaceWith(frag)
      }
      t.classList.add('rise')
    })
    once(titles, 0.4, t => t.classList.add('in'))

    const rows = [...document.querySelectorAll('.stack')]
    rows.forEach(ul => { [...ul.children].forEach((li, i) => li.style.setProperty('--i', i)); ul.classList.add('cascade') })
    once(rows, 0.3, ul => ul.classList.add('in'))

    // 6. blocks fade up as they reach the screen; side-by-side blocks (the two project cards) follow one another
    const blocks = [...document.querySelectorAll('.eyebrow, .aboutLead, .scene, #about .chapter, .jobText, .projIntro, .proj, .chapter .place')]
    blocks.forEach(el => {
      el.classList.add('reveal')
      const sib = el.matches('.proj') ? [...el.parentElement.children].indexOf(el) : 0
      el.style.setProperty('--d', sib)
    })
    // a bottom margin makes each block start when it is a little way onto the screen, not at its very edge
    const io2 = new IntersectionObserver(entries => { for (const e of entries) if (e.isIntersecting) { e.target.classList.add('in'); io2.unobserve(e.target) } }, { rootMargin: '0px 0px -8% 0px' })
    blocks.forEach(el => io2.observe(el))

    const art = document.querySelector('.footArt')
    if (art) {
      let queued = false
      const lift = () => {
        queued = false
        const r = art.getBoundingClientRect(), vh = innerHeight
        if (r.top > vh || r.bottom < 0) return
        const p = Math.min(1, Math.max(0, (vh - r.top) / r.height)) // 0 as it appears, 1 at the very bottom of the page
        art.style.transform = `translateY(${((1 - p) * 70).toFixed(1)}px)`
      }
      addEventListener('scroll', () => { if (!queued) { queued = true; requestAnimationFrame(lift) } }, { passive: true })
      lift()
    }
  }

  // "Teddlo" photo peek: keep the card on screen, flip it below when there is no room above, and let touch users tap it open
  const peeks = []
  document.querySelectorAll('.peek').forEach(btn => {
    const card = btn.querySelector('.peekCard')
    const place = () => {
      const w = btn.getBoundingClientRect(), cw = card.offsetWidth, ch = card.offsetHeight, pad = 12, gap = 14
      const below = w.top < ch + gap + 60 // no room above under the top bar
      const x = Math.min(Math.max(w.left + w.width / 2 - cw / 2, pad), innerWidth - pad - cw)
      const y = below ? w.bottom + gap : w.top - gap - ch
      btn.classList.toggle('below', below)
      btn.style.setProperty('--x', Math.round(x) + 'px')
      btn.style.setProperty('--y', Math.round(y) + 'px')
      btn.style.setProperty('--ox', Math.round(w.left + w.width / 2 - x) + 'px') // grow out of the word
    }
    peeks.push({ btn, place })
    btn.addEventListener('pointerenter', place)
    btn.addEventListener('focus', place)
    btn.addEventListener('click', () => {
      const open = btn.getAttribute('aria-expanded') !== 'true'
      document.querySelectorAll('.peek[aria-expanded="true"]').forEach(b => b.setAttribute('aria-expanded', 'false'))
      if (open) { place(); btn.setAttribute('aria-expanded', 'true') }
    })
  })
  document.addEventListener('click', e => {
    if (!e.target.closest('.peek')) document.querySelectorAll('.peek[aria-expanded="true"]').forEach(b => b.setAttribute('aria-expanded', 'false'))
  })
  // keep an open card stuck to its word while the page scrolls
  addEventListener('scroll', () => peeks.forEach(p => { if (p.btn.matches(':hover, :focus-visible, [aria-expanded="true"]')) p.place() }), { passive: true })
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') document.querySelectorAll('.peek[aria-expanded="true"]').forEach(b => b.setAttribute('aria-expanded', 'false'))
  })
  addEventListener('resize', () => { pin(); setCol() })


  // sound toggle label
  const s = document.querySelector('.sound'), snd = document.getElementById('snd')
  // remembered, so the toggle sound stays off on every page once switched off
  const setSnd = on => { s.setAttribute('aria-pressed', on); snd.textContent = on ? '[On]' : '[Off]' }
  try { if (localStorage.getItem('sound') === 'off') setSnd(false) } catch (e) {}
  s.addEventListener('click', () => { const on = s.getAttribute('aria-pressed') !== 'true'; setSnd(on); try { localStorage.setItem('sound', on ? 'on' : 'off') } catch (e) {} })

  // "YOU" cursor: placed straight on the pointer every move, no easing
  const you = document.getElementById('you')
  addEventListener('pointermove', e => {
    if (e.pointerType !== 'mouse') return
    you.style.transform = `translate3d(${e.clientX - 8}px, ${e.clientY - 8}px, 0)`
    you.classList.add('on')
  }, { passive: true })
  document.documentElement.addEventListener('pointerleave', () => you.classList.remove('on'))

  // email: put together here so bots that read raw HTML never see it
  const copyBtn = document.getElementById('copy')
  const mail = copyBtn.dataset.u + '@' + copyBtn.dataset.d
  const mailText = document.getElementById('mailText'), live = document.getElementById('copied')
  mailText.textContent = mail
  document.querySelectorAll('[data-mail]').forEach(a => { a.href = 'mailto:' + mail })
  copyBtn.addEventListener('click', async () => {
    try { await navigator.clipboard.writeText(mail) } catch { location.href = 'mailto:' + mail; return }
    mailText.textContent = 'copied!'; live.textContent = 'Email address copied'
    setTimeout(() => { mailText.textContent = mail; live.textContent = '' }, 1400)
  })

// phone menu: opens the link panel under the header
const menuBtn = document.querySelector('.menu'), panel = document.getElementById('panel')
menuBtn.addEventListener('click', () => {
  const open = menuBtn.getAttribute('aria-expanded') !== 'true'
  menuBtn.setAttribute('aria-expanded', open)
  panel.hidden = !open
})
panel.addEventListener('click', e => { if (e.target.closest('a')) { panel.hidden = true; menuBtn.setAttribute('aria-expanded', 'false') } })

// "More" menu: the triangle turns down and the list opens below
const moreBtn = document.querySelector('.moreBtn'), moreMenu = document.getElementById('moreMenu')
const setMore = open => {
  moreBtn.setAttribute('aria-expanded', open)
  if (open) {
    moreMenu.hidden = false
    moreMenu.classList.add('enter')
    requestAnimationFrame(() => moreMenu.classList.remove('enter'))
  } else {
    moreMenu.hidden = true
  }
}
moreBtn.addEventListener('click', () => setMore(moreBtn.getAttribute('aria-expanded') !== 'true'))
document.addEventListener('click', e => { if (!e.target.closest('.more')) setMore(false) })
document.addEventListener('keydown', e => { if (e.key === 'Escape' && moreBtn.getAttribute('aria-expanded') === 'true') { setMore(false); moreBtn.focus() } })
moreMenu.addEventListener('click', e => { if (e.target.closest('a')) setMore(false) })
