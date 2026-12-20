'use strict'

import { kravInloggning, hamtaInloggadAnvandare, loggaUt } from './auth/auth.js'

// Skydda sidan: skicka till login.html om man inte är inloggad
kravInloggning('login.html')

document.addEventListener('DOMContentLoaded', () => {
  const anvandare = hamtaInloggadAnvandare()
  const valkomstText = document.querySelector('#valkomst-text')

  if (valkomstText && anvandare) {
    valkomstText.textContent = `Inloggad som ${anvandare.personnummer}`
  }

  const loggaUtKnapp = document.querySelector('#logga-ut-knapp')
  loggaUtKnapp?.addEventListener('click', () => {
    loggaUt('login.html')
  })
})
