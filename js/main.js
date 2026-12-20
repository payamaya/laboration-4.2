'use strict'
/**
 *  Validera Formulärt Inmatning
 *@return {Boolean}
 */

import './header.js'
import { skapaNavigeringsMeny } from './navigeringsMeny.js'
import './footer.js'
// Kör koden först när hela HTML dokumentet har laddats in i webbläsaren
document.addEventListener('DOMContentLoaded', () => {
  // Anropa funktionen för att generera menyn
  skapaNavigeringsMeny()
})
