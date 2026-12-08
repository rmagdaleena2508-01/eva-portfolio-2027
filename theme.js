// Evening mode. Loaded in <head> before the page paints, so a saved choice never flashes light first.
// Light is the default; evening only when the visitor picks it. The choice is remembered on every page.
;(function () {
  var root = document.documentElement
  try { if (localStorage.getItem('theme') === 'dark') root.classList.add('dark') } catch (e) {}
  function sync () {
    var dark = root.classList.contains('dark')
    document.querySelectorAll('[data-theme-toggle]').forEach(function (b) {
      b.setAttribute('aria-pressed', dark ? 'true' : 'false')
      b.setAttribute('aria-label', dark ? 'Switch to light mode' : 'Switch to evening mode')
    })
  }
  function toggle (btn) {
    var dark = !root.classList.contains('dark')
    var apply = function () { root.classList.toggle('dark', dark); try { localStorage.setItem('theme', dark ? 'dark' : 'light') } catch (e) {} sync() }
    if (!document.startViewTransition || matchMedia('(prefers-reduced-motion: reduce)').matches) { apply(); return }
    // the new theme spreads out from the button in a growing circle
    var r = btn.getBoundingClientRect(), x = r.left + r.width / 2, y = r.top + r.height / 2
    var end = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y))
    var t = document.startViewTransition(apply)
    t.ready.then(function () {
      root.animate({ clipPath: ['circle(0px at ' + x + 'px ' + y + 'px)', 'circle(' + end + 'px at ' + x + 'px ' + y + 'px)'] },
        { duration: 520, easing: 'cubic-bezier(.4,0,.2,1)', pseudoElement: '::view-transition-new(root)' })
    }).catch(function () {})
  }
  document.addEventListener('DOMContentLoaded', function () {
    sync()
    document.querySelectorAll('[data-theme-toggle]').forEach(function (b) { b.addEventListener('click', function () { toggle(b) }) })
  })
})()
