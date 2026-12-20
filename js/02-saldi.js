// Traccia 02 · I libri in saldo
// La consegna è nel README, alla voce "02 · I libri in saldo".

// # I dati: sono già pronti, non cambiarli.
// I dati sono già nella pagina: sono i libri della lista.

/*
  STEPS
  1 - Preparazione: prendo gli elementi con la classe .in-saldo e i'id del paragrafo #conteggio-saldi
  2 - prendo tutte le classi in saldo e gli aggiungo la classe evidenziato
  3 - infine mi faccio dire quanti sono i libri in saldo

*/

// # Il tuo codice
const elementiInSaldo = document.querySelectorAll(".in-saldo");
console.log(elementiInSaldo.length);

const elementoConteggio = document.querySelector("#conteggio-saldi");
console.log(elementoConteggio);

elementiInSaldo.forEach((libro) => {
  libro.classList.add("evidenziato");
});

elementoConteggio.innerText = `I libri in saldo sono: ${elementiInSaldo.length}`;