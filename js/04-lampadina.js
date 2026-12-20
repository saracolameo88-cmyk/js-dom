// Traccia 04 · La lampadina
// La consegna è nel README, alla voce "04 · La lampadina".

// # I dati: sono già pronti, non cambiarli.
// I dati sono già nella pagina. Le due immagini sono nella cartella img.

/*
  STEPS
  1 - Preparazione: seleziono l’immagine e il pulsante poi inizializzo con false la variabile che ricorda se la lampadina è accesa o spenta
  2 - al click del pulsante l'immagie della lampadina si accende e il testo alternativo cambia e anche il testo del pulsante cambia
  3 - quando ricicco il pulsante il testo alternativo dell'immagine e l'immagine ritornano allo stato iniziale
*/

// # Il tuo codice
let statoDellaLampadina = false;
const elementoImmagine = document.querySelector("#foto-lampadina");
const elementoPulsante = document.querySelector("#pulsante-luce");

const accendiLampadina = () => {
  console.log("click");
  if (statoDellaLampadina === false) {
    elementoImmagine.src = "img/lampadina-accesa.svg";
    elementoImmagine.alt = "Lampadina accesa";
    elementoPulsante.innerText = "Spegni"
    statoDellaLampadina = true;
  } else {
    elementoImmagine.src = "img/lampadina-spenta.svg";
    elementoImmagine.alt = "Lampadina spenta";
    elementoPulsante.innerText = "Accendi"
    statoDellaLampadina = false;
  };
};

elementoPulsante.addEventListener("click", accendiLampadina);
