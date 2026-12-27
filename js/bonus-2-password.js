// Bonus 2 · Mostra la password
// La consegna è nel README, alla voce "Bonus 2 · Mostra la password".

// # I dati: sono già pronti, non cambiarli.
// I dati sono già nella pagina.

/*
  STEPS
  1 - Preparazione: quali elementi della pagina mi servono?
  2 -
  3 -
*/

// # Il tuo codice
const elementoPassword = document.getElementById('campo-password');
const elementoPulsante = document.getElementById('pulsante-mostra');

elementoPulsante.addEventListener('click', () => {
  if (elementoPassword.type === 'password') {
    elementoPassword.type = 'text';
    elementoPulsante.innerText = 'Nascondi';
  } else {
    elementoPassword.type = 'password';
    elementoPulsante.innerText = 'Mostra';
  }
});