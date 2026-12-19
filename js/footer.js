'use strict'

import { sidor } from './sidor.js'

class SiteFooter extends HTMLElement {
  connectedCallback() {
    this.innerHTML = `
      <footer class="sidfot">
        <div class="sidfot-innehall">
          <!-- Kolumn 1: Om tjänsten / Logotyp -->
          <div class="sidfot-kolumn">
            <img class="sidfot-logotyp" src="assets/Logotyp_fagersta.svg" alt="Fagersta kommun logotyp" width="60" height="60">
            <h2 class="sidfot-rubrik">Färdtjänst Fagersta</h2>
            <p>Boka och hantera dina färdtjänstresor enkelt och tryggt dygnet runt.</p>
          </div>

          <!-- Kolumn 2: Snabblänkar (Meny) -->
          <nav class="sidfot-kolumn" aria-label="Sidfotsmeny">
            <h2 class="sidfot-rubrik">Snabblänkar</h2>
            <ul id="sidfot-meny-lista" class="sidfot-lista"></ul>
          </nav>

          <!-- Kolumn 3: Kontakt & Öppettider -->
          <div class="sidfot-kolumn">
            <h2 class="sidfot-rubrik">Kontakt & Kundtjänst</h2>
            <ul class="sidfot-lista">
              <li>Telefon: <a href="tel:022344000">0223-440 00</a></li>
              <li>E-post: <a href="mailto:fardtjanst@fagersta.se">fardtjanst@fagersta.se</a></li>
              <li>Telefontid: Mån–Fre 08:00–16:00</li>
            </ul>
          </div>
        </div>

        <div class="sidfot-botten">
          <p>&copy; 2026 Fagersta kommun – Färdtjänst Bokningssystem</p>
        </div>
      </footer>
    `

    this.skapaSidfotsMeny()
  }
  skapaSidfotsMeny() {
    const menyLista = this.querySelector('#sidfot-meny-lista')
    if (!menyLista) return

    const nuvarandesida =
      window.location.pathname.split('/').pop() || 'index.html'

    sidor.forEach((sida) => {
      const li = document.createElement('li')
      const a = document.createElement('a')
      a.href = sida.lank
      a.textContent = sida.namn

      if (nuvarandesida === sida.lank) {
        a.classList.add('aktiv')
      }

      li.appendChild(a)
      menyLista.appendChild(li)
    })
  }
}

customElements.define('site-footer', SiteFooter)
