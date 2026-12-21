// Traccia 07 · Il menu della pizzeria
// La consegna è nel README, alla voce "07 · Il menu della pizzeria".

// # I dati: sono già pronti, non cambiarli.
const menuPizzeria = [
  { nome: 'Margherita', prezzo: 6 },
  { nome: 'Marinara', prezzo: 5 },
  { nome: 'Diavola', prezzo: 7.5 },
  { nome: 'Quattro formaggi', prezzo: 8.5 },
  { nome: 'Napoli', prezzo: 6.5 },
];

/*
  STEPS
  1 - mo servono l'id del bottone e lista pizze
  2 - per prima cosa faccio vedere la lista all'apertura
  3 - poi al click del pulsante faccio vedere sono le pizze sotto i 7 euro
*/

// # Il tuo codice
const elementoListaCompleta = document.querySelector('#lista-pizze');
const elementoPizzaEconomica = document.querySelector('#pulsante-economiche');

let listinoMenu = "";

menuPizzeria.forEach((pizza) => {
  listinoMenu += `<li>${pizza.nome}<span class="prezzo">  ${pizza.prezzo.toFixed(2)} €</span></li>`;
});

elementoListaCompleta.innerHTML = listinoMenu;

elementoPizzaEconomica.addEventListener("click", () => {
  console.log("click")
  listinoMenu = "";
  const pizzeEconomiche = menuPizzeria.filter((pizza) => {
    if (pizza.prezzo < 7) {
      return true
    }
  });
  pizzeEconomiche.forEach((economica) => {
    listinoMenu += `<li>${economica.nome}<span class="prezzo"> ${economica.prezzo.toFixed(2)} €</span></li>`;
  });
  elementoListaCompleta.innerHTML = listinoMenu;
});
