'use strict'

const AUTH_KEY = 'fardtjanst'

// Hämta inloggad anvndare eller retunera null
export function hamtaInloggadAnvandare() {
  const data = localStorage.getItem(AUTH_KEY)
  return data ? JSON.parse(data) : null
}
// Kontrollerar om användaren är inloggad
export function arInloggad() {
  return hamtaInloggadAnvandare() !== null
}
// Logga in och spara i localstorage
export function loggaIn(anvandareData, omdirigeraTill = 'mittkonto.html') {
  localStorage.setItem(AUTH_KEY, JSON.stringify(anvandareData))
  window.location.href = omdirigeraTill
}
// Skydda sidor som kräver inloggning (protected route typ)
export function loggaUt(omdirigeraTill = 'login.html') {
  localStorage.removeItem(AUTH_KEY)
  window.location.href = omdirigeraTill
}

export function kravInloggning(omdirigeraTill = 'login.html') {
  if (!arInloggad) {
    window.location.href = omdirigeraTill
  }
}
