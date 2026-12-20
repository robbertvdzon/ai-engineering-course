// De cursus blijft ook zonder het persoonlijke leerjournaal navigeerbaar.
async function toonVoortgang() {
  if (location.origin !== 'https://robbertvdzon.github.io') return
  const link = document.querySelector('.journey-status')
  try {
    const response = await fetch(link.href, { credentials: 'omit' })
    if (!response.ok) return
    const bron = document.createElement('template')
    bron.innerHTML = await response.text()
    const kaarten = document.querySelectorAll('.modules a')
    const labels = Array.from(kaarten, (_, i) =>
      bron.content.querySelector(`.modules a[href="#module-${i + 1}"] span`)?.textContent.trim()
    )
    if (!labels.every((label, i) => label?.startsWith(`0${i + 1} · `))) return
    kaarten.forEach((kaart, i) => {
      kaart.querySelector('span').textContent = labels[i]
    })
    link.hidden = false
  } catch {
    // De lokale modulenummers blijven staan als de voortgang niet beschikbaar is.
  }
}
toonVoortgang()
