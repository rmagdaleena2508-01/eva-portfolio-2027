  // ruler: tick every 50px, number every 100px
  const ruler = document.getElementById('ruler')
  let h = ''
  for (let x = 0; x <= 2400; x += 50) {
    const major = x % 100 === 0
    h += `<span class="tick ${major ? 'major' : 'minor'}" style="left:${x}px"></span>`
    if (major) h += `<span class="num" style="left:${x}px">${x}</span>`
  }
  ruler.innerHTML = h

  // Dublin live time
  const fmt = new Intl.DateTimeFormat('en-US', { timeZone: 'Europe/Dublin', hour: 'numeric', minute: '2-digit', second: '2-digit', hour12: true })
  const t = document.getElementById('time')
  const tick = () => { t.textContent = fmt.format(new Date()) }
  tick(); setInterval(tick, 1000)

  // keep the hello and headline where the reference puts them, even when our longer line wraps to 3 lines
  const line = document.querySelector('.line'), body = document.querySelector('.body')
  const pin = () => {
    const lh = parseFloat(getComputedStyle(line).lineHeight)
    const tops = new Set([...line.querySelectorAll('.inner:not(.pic)')].map(e => Math.round(e.getBoundingClientRect().top / 8)))
    const extra = Math.max(0, tops.size - 2)
    body.style.setProperty('--spare', Math.max(0, 110 - extra * lh) + 'px')
  }
  document.fonts.ready.then(pin); addEventListener('resize', pin)

  // headline rise-in
  requestAnimationFrame(() => requestAnimationFrame(() => document.querySelector('.line').classList.add('ready')))

  // sound toggle label
  const s = document.querySelector('.sound'), snd = document.getElementById('snd')
  s.addEventListener('click', () => { const on = s.getAttribute('aria-pressed') !== 'true'; s.setAttribute('aria-pressed', on); snd.textContent = on ? '[On]' : '[Off]' })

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
