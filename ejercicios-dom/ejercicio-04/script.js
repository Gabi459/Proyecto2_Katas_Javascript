// Ejercicio DOM 4

// 1.1 Evento click en el botón con id btnToClick
const btnToClick = document.querySelector("#btnToClick");
btnToClick.addEventListener("click", (event) => {
  console.log("Evento click:", event);
});

// 1.2 Evento 'focus' en el input con clase .focus
const focusInput = document.querySelector(".focus");
focusInput.addEventListener("focus", (event) => {
  console.log("Valor del input al hacer focus:", event.target.value);
});

// 1.3 Evento 'input' en el input con clase .value
const valueInput = document.querySelector(".value");
valueInput.addEventListener("input", (event) => {
  console.log("Valor actual del input:", event.target.value);
});
