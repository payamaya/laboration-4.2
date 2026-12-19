'use strict'
export function initieraTemaKnapp() {
  const temaKnapp = document.querySelector('#tema-knapp')
  if (!temaKnapp) return

  const sparatTema = localStorage.getItem('tema')
  const systemArLjust = window.matchMedia(
    '(prefers-color-scheme: light)',
  ).matches
  let aktuelltTema = sparatTema || (systemArLjust ? 'light' : 'dark')

  const uppdateraTema = (tema) => {
    document.documentElement.setAttribute('data-theme', tema)
    localStorage.setItem('tema', tema)

    if (tema === 'light') {
      temaKnapp.textContent = '🌙 Mörkt läge'
      temaKnapp.setAttribute('aria-label', 'Byt till mörkt läge')
    } else {
      temaKnapp.textContent = '☀️ Ljust läge'
      temaKnapp.setAttribute('aria-label', 'Byt till ljust läge')
    }
  }

  uppdateraTema(aktuelltTema)

  temaKnapp.addEventListener('click', () => {
    aktuelltTema = aktuelltTema === 'light' ? 'dark' : 'light'
    uppdateraTema(aktuelltTema)
  })
}
