// Bonus 1 · I caratteri rimanenti
// La consegna è nel README, alla voce "Bonus 1 · I caratteri rimanenti".

// # I dati: sono già pronti, non cambiarli.
// I dati sono già nella pagina.
const massimoCaratteri = 140;

/*
  STEPS
  1 - Preparazione: quali elementi della pagina mi servono?
  2 -
  3 -
*/

// # Il tuo codice
const elementoCommento = document.getElementById('campo-commento');
const elementoCaratteri = document.getElementById('caratteri-rimanenti');

console.log(elementoCommento, elementoCaratteri);

elementoCommento.addEventListener('input', () => {
  console.log(elementoCommento.value.length);
  const caratteriRimanenti = massimoCaratteri - elementoCommento.value.length;
  elementoCaratteri.innerText = caratteriRimanenti;
  if (caratteriRimanenti < 0) {
    elementoCaratteri.classList.add('esaurito');
  } else {
    elementoCaratteri.classList.remove('esaurito');
  }
});

