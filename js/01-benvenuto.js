// Traccia 01 · Il benvenuto della libreria
// La consegna è nel README, alla voce "01 · Il benvenuto della libreria".

// # I dati: sono già pronti, non cambiarli.
const nomeNegozio = 'Libreria Pagine Sparse';
const orarioApertura = '9:30';

/*
  STEPS
  1 - Preparazione: quali elementi della pagina mi servono?
  2 - id nome del negozio sull html 
  3 - id del paragrafo con il messaggio di benvenuto
*/

// # Il tuo codice

const elementoNomeNegozio = document.querySelector('#nome-negozio');
console.log(elementoNomeNegozio);
const elementoParagrafoMessaggioBenvenuto = document.querySelector('#messaggio-benvenuto');
console.log(elementoParagrafoMessaggioBenvenuto);

elementoNomeNegozio.innerText = nomeNegozio;
elementoParagrafoMessaggioBenvenuto.innerHTML = `Oggi apriamo alle <strong>${orarioApertura}</strong>`;