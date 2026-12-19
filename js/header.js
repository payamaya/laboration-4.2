'use strict'

import { sidor } from './sidor.js'
// FUNKTION: Generera navigationsmeny
export function skapaNavigeringsMeny() {
  // Hämta listelementet från HTML-Koden
  const menyLista = document.querySelector('#meny-lista')

  if (!menyLista) return
  menyLista.innerHTML = ''

  // Hämta aktuella filnam för att kunna markera aktiv sida med index.html fallback
  const nuvarandesida =
    window.location.pathname.split('/').pop() || 'index.html'
  // Mappa genom arrayen och bygg meny alternativen
  sidor.forEach((sida) => {
    // Skapa nytt list element <li>
    const listElement = document.createElement('li')
    // Skapa en ny länk <a>
    const lankElement = document.createElement('a')
    lankElement.href = sida.lank

    // Kontrollera om länken matchar sidan användaren besöker
    if (nuvarandesida === sida.lank) {
      lankElement.classList.add('aktiv')
    }
    // 2. Skapa <img> för ikonen/logotypen om den finns
    if (sida.ikon) {
      const ikonImg = document.createElement('img')
      ikonImg.src = sida.ikon
      ikonImg.alt = ''
      ikonImg.classList.add('meny-ikon')
      lankElement.appendChild(ikonImg)
    }

    // 3. Lägg till texten i en <span> och stoppa in i <a>
    const textSpan = document.createElement('span')
    textSpan.textContent = sida.namn
    lankElement.appendChild(textSpan)

    // Lägg till länken inuti listelementet och listelementet inuti menyen
    listElement.appendChild(lankElement)
    menyLista.appendChild(listElement)
  })
}

class SiteHeader extends HTMLElement {
  connectedCallback() {
    this.innerHTML = `
      <header class="sidhuvud">
    <div class="logotyp">
      <a href="index.html">
        <img class="logotyp-bild" src="assets/Logotyp_fagersta.svg" alt="Fagersta kommun logotyp" width="68"
          height="68">
      </a>
    </div>
    <!-- Hamburgarknapp för mobila skärmar -->
    <button class="meny-knapp" id="meny-knapp" aria-label="Öppna navigeringsmeny" aria-expanded="false">
      <span class="meny-barre"></span>
      <span class="meny-barre"></span>
      <span class="meny-barre"></span>
    </button>
    <nav class="navigering" id="navigering">
      <ul id="meny-lista" class="meny-lista">
      </ul>
    </nav>
  </header>
    `
    skapaNavigeringsMeny()

    // Öppna/stäng mobilmenyn vid klick på hamburgarknappen
    const menyKnapp = this.querySelector('#meny-knapp')
    const navigering = this.querySelector('#navigering')

    menyKnapp?.addEventListener('click', () => {
      const arOppen = navigering.classList.toggle('oppen')
      menyKnapp.classList.toggle('oppen', arOppen)
      menyKnapp.setAttribute('aria-expanded', String(arOppen))
    })
  }
}
customElements.define('site-header', SiteHeader)
