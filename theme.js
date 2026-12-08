// Evening mode. Loaded in <head> before the page paints, so a saved choice never flashes light first.
// Light is the default; evening only when the visitor picks it. The choice is remembered on every page.
;(function () {
  var root = document.documentElement
  try { if (localStorage.getItem('theme') === 'dark') root.classList.add('dark') } catch (e) {}

  // The switch is a soft cross-fade with a little blur: the old look blurs and fades out while the new one
  // blurs in and settles. (It used to grow as a circle from the button, which read as something sweeping over the page.)
  var css = document.createElement('style')
  css.textContent =
    '::view-transition-old(root),::view-transition-new(root){animation-duration:.45s;animation-timing-function:cubic-bezier(.4,0,.2,1);animation-fill-mode:both;mix-blend-mode:normal}' +
    '::view-transition-old(root){animation-name:themeOut}::view-transition-new(root){animation-name:themeIn}' +
    '@keyframes themeOut{to{opacity:0;filter:blur(8px)}}@keyframes themeIn{from{opacity:0;filter:blur(8px)}}'
  document.head.appendChild(css)

  // The click sound: the "bright" UI sound from the sound kit (a 660 to 990 Hz rising tone plus a crisp 4200 Hz click),
  // synthesized live with Web Audio, so there is no audio file. Silent when Sound is set to [Off].
  var ac = null
  function soundOn () { try { return localStorage.getItem('sound') !== 'off' } catch (e) { return true } }
  function playToggle () {
    if (!soundOn()) return
    try {
      ac = ac || new (window.AudioContext || window.webkitAudioContext)({ latencyHint: 'interactive' })
      if (ac.state === 'suspended') ac.resume()
      var t = ac.currentTime
      var master = ac.createGain(); master.gain.value = 0.9
      var comp = ac.createDynamicsCompressor()
      comp.threshold.value = -20; comp.knee.value = 12; comp.ratio.value = 5; comp.attack.value = 0.002; comp.release.value = 0.18
      master.connect(comp)
      var pan = ac.createStereoPanner ? ac.createStereoPanner() : null
      if (pan) { pan.pan.value = 0.3; comp.connect(pan); pan.connect(ac.destination) } else comp.connect(ac.destination)
      var o = ac.createOscillator(), g = ac.createGain(); o.type = 'sine'
      o.frequency.setValueAtTime(660, t); o.frequency.exponentialRampToValueAtTime(990, t + 0.06)
      g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(0.22, t + 0.006); g.gain.exponentialRampToValueAtTime(0.0001, t + 0.075 + 0.015)
      o.connect(g); g.connect(master); o.start(t); o.stop(t + 0.19)
      var buf = ac.createBuffer(1, Math.floor(ac.sampleRate * 0.03), ac.sampleRate), d = buf.getChannelData(0)
      for (var i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1
      var n = ac.createBufferSource(), f = ac.createBiquadFilter(), ng = ac.createGain(); n.buffer = buf
      f.type = 'bandpass'; f.frequency.value = 4200; f.Q.value = 1.4
      ng.gain.setValueAtTime(0.0001, t); ng.gain.exponentialRampToValueAtTime(0.14, t + 0.002); ng.gain.exponentialRampToValueAtTime(0.0001, t + 0.012)
      n.connect(f); f.connect(ng); ng.connect(master); n.start(t); n.stop(t + 0.03)
    } catch (e) {}
  }

  function sync () {
    var dark = root.classList.contains('dark')
    document.querySelectorAll('[data-theme-toggle]').forEach(function (b) {
      b.setAttribute('aria-pressed', dark ? 'true' : 'false')
      b.setAttribute('aria-label', dark ? 'Switch to light mode' : 'Switch to evening mode')
    })
  }
  function toggle () {
    playToggle()
    var dark = !root.classList.contains('dark')
    var apply = function () { root.classList.toggle('dark', dark); try { localStorage.setItem('theme', dark ? 'dark' : 'light') } catch (e) {} sync() }
    if (!document.startViewTransition || matchMedia('(prefers-reduced-motion: reduce)').matches) { apply(); return }
    var t = document.startViewTransition(apply)
    ;['ready', 'finished', 'updateCallbackDone'].forEach(function (k) { if (t[k] && t[k].catch) t[k].catch(function () {}) })
  }
  document.addEventListener('DOMContentLoaded', function () {
    sync()
    document.querySelectorAll('[data-theme-toggle]').forEach(function (b) { b.addEventListener('click', toggle) })
  })
})()
