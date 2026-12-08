// Click (or tap) a cut-out letter: it hops up and lands at a new tilt, like a scrap of paper flicked on a desk.
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches
document.querySelectorAll('.cutout .tile').forEach(tile => {
  tile.addEventListener('click', () => {
    let r
    do { r = Math.round(Math.random() * 12 - 6) } while (Math.abs(r - (parseFloat(getComputedStyle(tile).rotate) || 0)) < 3) // small turns: each tile already has its own tilt
    tile.style.setProperty('--r', r + 'deg')
    if (calm) return
    tile.classList.add('hop')
    setTimeout(() => tile.classList.remove('hop'), 180)
  })
})

// Put the email address together in the browser, so bots reading raw HTML never see it.
const mail = ['connect.evangelinarajendran', 'gmail.com'].join('@')
document.querySelectorAll('[data-mail]').forEach(a => { a.href = 'mailto:' + mail })
document.querySelectorAll('[data-mail-text]').forEach(s => { s.textContent = mail })

// The Email square copies the address and a small "Email copied" bubble pops out of it.
const copyBtn = document.querySelector('.copyMail'), note = document.getElementById('copyNote')
let hide
async function copyText (text) {
  try { await navigator.clipboard.writeText(text); return true } catch {}
  const t = document.createElement('textarea') // older browsers: copy through a hidden text box
  t.value = text; t.setAttribute('readonly', ''); t.style.cssText = 'position:fixed;opacity:0'
  document.body.append(t); t.select()
  let ok = false
  try { ok = document.execCommand('copy') } catch {}
  t.remove(); return ok
}
copyBtn?.addEventListener('click', async () => {
  if (!(await copyText(mail))) { location.href = 'mailto:' + mail; return }
  copyBtn.classList.add('copied'); note.textContent = 'Email address copied'
  clearTimeout(hide)
  hide = setTimeout(() => { copyBtn.classList.remove('copied'); note.textContent = '' }, 1600)
})

// The star's eyes look at the cursor (or the last tap). Each pupil slides up to a few units inside its white eye.
const star = document.querySelector('.star')
if (star && !calm) {
  const eyes = [...star.querySelectorAll('.eye')].map(g => ({ cx: +g.dataset.cx, cy: +g.dataset.cy, pupil: g.querySelector('.pupil') }))
  let px = null, py = null, queued = false
  const look = () => {
    queued = false
    const r = star.getBoundingClientRect(), k = r.width / 200 // screen px per star unit (ignores the small tilt)
    for (const e of eyes) {
      const dx = px - (r.left + e.cx * k), dy = py - (r.top + e.cy * k), d = Math.hypot(dx, dy) || 1
      const reach = Math.min(1, d / 120) // close to the eye, look less far
      e.pupil.setAttribute('transform', `translate(${(dx / d * 6 * reach).toFixed(2)} ${(dy / d * 11 * reach).toFixed(2)})`)
    }
  }
  addEventListener('pointermove', ev => { px = ev.clientX; py = ev.clientY; if (!queued) { queued = true; requestAnimationFrame(look) } }, { passive: true })
  // phones: the eyes turn to wherever you tap or touch
  addEventListener('pointerdown', ev => { px = ev.clientX; py = ev.clientY; if (!queued) { queued = true; requestAnimationFrame(look) } }, { passive: true })
}
