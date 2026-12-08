// Click (or tap) a cut-out letter: it hops up and lands at a new tilt, like a scrap of paper flicked on a desk.
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches
document.querySelectorAll('.cutout .tile').forEach(tile => {
  tile.addEventListener('click', () => {
    let r
    do { r = Math.round(Math.random() * 24 - 12) } while (Math.abs(r - parseFloat(getComputedStyle(tile).rotate || 0)) < 5)
    tile.style.setProperty('--r', r + 'deg')
    if (calm) return
    tile.classList.add('hop')
    setTimeout(() => tile.classList.remove('hop'), 180)
  })
})
