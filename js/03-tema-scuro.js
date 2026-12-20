// Traccia 03 · Il tema scuro
// La consegna è nel README, alla voce "03 · Il tema scuro".

// # I dati: sono già pronti, non cambiarli.
// I dati sono già nella pagina.

/*
  STEPS
  1 - Preparazione: chiamo il body e il pulsante
  2 - al click il body prende laclasse tema scuro e i pulsane tema chiaro
  3 - quando riclicco sul pulsante il bodi tora normale e il pulsante con il tema scuro
*/

// # Il tuo codice

const elementoTemaDelBody = document.querySelector("body");
const elementoTemaPulsante = document.querySelector("#pulsante-tema");
console.log(elementoTemaDelBody);
console.log(elementoTemaPulsante);

const cambiaTema = () => {
  console.log("click");
  elementoTemaDelBody.classList.toggle("tema-scuro");
  if (elementoTemaDelBody.classList.contains("tema-scuro")) {
    elementoTemaPulsante.innerText = "tema chiaro";
  } else {
    elementoTemaPulsante.innerText = "tema scuro";
  }
};

elementoTemaPulsante.addEventListener("click", cambiaTema);