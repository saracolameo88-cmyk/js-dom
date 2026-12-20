// Traccia 06 · La playlist
// La consegna è nel README, alla voce "06 · La playlist".

// # I dati: sono già pronti, non cambiarli.
const braniPlaylist = ['Azzurro', 'Volare', 'Felicità', 'Sarà perché ti amo', 'Vamos a la playa'];

/*
  STEPS
  1 - Preparazione: seleziono il numero dei brani e la lista dei brani
  2 - ricavo il numero dei brani e lo mostro nel paragrafo numero-brani
  3 - poi creo una variabile listadeibrani e utilizzo un ciclo per aggiungere un elemento <li> per ciascuno, dopo il ciclo, inserisco la lista nella pagina una sola volta.
*/
// # Il tuo codice

const elementoNumeroBrani = document.querySelector('#numero-brani');
const elementoListaBrani = document.querySelector('#lista-brani');

elementoNumeroBrani.innerText = `${braniPlaylist.length} brani`;

let listaDeiBrani = "";
braniPlaylist.forEach((brano) => {
  listaDeiBrani += `<li>${brano}</li>`;
});
elementoListaBrani.innerHTML = listaDeiBrani;