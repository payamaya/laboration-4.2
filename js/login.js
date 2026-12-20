'use strict'
import { arInloggad, loggaIn } from './auth/auth.js'

document.addEventListener('DOMContentLoaded', () => {
  // Om användaren är Inloggad
  if (arInloggad()) {
    window.location.href = 'mittkonto.html'
    return
  }
  const loginForm = document.querySelector('#login-form')
  const felMeddlande = document.querySelector('#login-felmeddelande')

  const personnummerInput = document.querySelector('#personnummer')
  const losenordInput = document.querySelector('#losenord')

  loginForm?.addEventListener('submit', (e) => {
    e.preventDefault()
    felMeddlande.textContent = ''

    const personnummer = personnummerInput.value.trim()
    const losenord = losenordInput.value.trim()

    if (!personnummer || losenord.length < 4) {
      felMeddlande.textContent = `Fyll i personnummer och ett lösenord på minst 4 tecken`
      return
    }
    // Töm fälten
    personnummerInput.value = ''
    losenordInput.value = ''

    // Spara användarens data i localstorage
    loggaIn(
      {
        personnummer,
        inloggadTid: new Date().toISOString(),
      },
      'mittkonto.html',
    )
  })
})
