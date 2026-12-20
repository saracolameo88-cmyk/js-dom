// Traccia 05 · Il contatore dei "Mi piace"
// La consegna è nel README, alla voce "05 · Il contatore dei "Mi piace"".

// # I dati: sono già pronti, non cambiarli.
// I dati sono già nella pagina.
const massimoLike = 10;

/*
  STEPS
  1 - gli elementi da selezionare sono: id="numero-like" , id="pulsante-like" , id="pulsante-azzera" e id="messaggio-like"
*/

// # Il tuo codice
const elementoNumeroLike = document.querySelector('#numero-like');
const elementoPulsanteLike = document.querySelector('#pulsante-like');
const elementoPulsanteAzzera = document.querySelector('#pulsante-azzera');
const elementoMessaggioLike = document.querySelector('#messaggio-like');

let conteggioLike = 0;

const aumentoLikeClick = () => {
  console.log("click");
  conteggioLike++
  elementoNumeroLike.innerText = conteggioLike;
  if (conteggioLike === massimoLike) {
    elementoPulsanteLike.disabled = true;
    elementoMessaggioLike.innerText = "Hai raggiunto il massimo";
  }
};

elementoPulsanteLike.addEventListener("click", aumentoLikeClick);

const azzeraLike = () => {
  console.log("click");
  conteggioLike = 0;
  elementoPulsanteLike.disabled = false;
  elementoMessaggioLike.innerText = "";
  elementoNumeroLike.innerText = "0";
};

elementoPulsanteAzzera.addEventListener("click", azzeraLike);
