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
