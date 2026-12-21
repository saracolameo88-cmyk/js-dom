// Traccia 08 · La newsletter
// La consegna è nel README, alla voce "08 · La newsletter".

// # I dati: sono già pronti, non cambiarli.
// I dati arrivano dal form.

/*
  STEPS
  1 - Preparazione: quali elementi della pagina mi servono?
  2 -
  3 -
*/

// # Il tuo codice
const elementoModuloNewsletter = document.getElementById('modulo-newsletter');
const elementoCampoNome = document.getElementById('campo-nome');
const elementoCampoEmail = document.getElementById('campo-email');
const elementoMessaggioNewsletter = document.getElementById('messaggio-newsletter');

elementoModuloNewsletter.addEventListener('submit', function (event) {
  event.preventDefault();

  const nomeUtente = elementoCampoNome.value.trim();
  const emailUtente = elementoCampoEmail.value.trim();

  if (nomeUtente === '' || emailUtente === '') {
    elementoMessaggioNewsletter.innerText = 'Scrivi il nome e la email';
    elementoMessaggioNewsletter.className = 'errore';
  } else {
    elementoMessaggioNewsletter.innerText = `Grazie ${nomeUtente}, ti scriveremo a ${emailUtente}`;
    elementoMessaggioNewsletter.className = 'successo';
    elementoCampoNome.value = '';
    elementoCampoEmail.value = '';
  }
});