// Ejercicio DOM 3

// 1.1 Lista ul > li con países
const countries = ["Japón", "Nicaragua", "Suiza", "Australia", "Venezuela"];
const ulCountries = document.createElement("ul");
for (const country of countries) {
  const li = document.createElement("li");
  li.textContent = country;
  ulCountries.appendChild(li);
}
document.body.appendChild(ulCountries);

// 1.2 Elimina el elemento con clase .fn-remove-me
const toRemove = document.querySelector(".fn-remove-me");
toRemove.remove();

// 1.3 Lista ul > li de coches en el div con data-function="printHere"
const cars = ["Mazda 6", "Ford fiesta", "Audi A4", "Toyota corola"];
const printHereDiv = document.querySelector('[data-function="printHere"]');
const ulCars = document.createElement("ul");
for (const car of cars) {
  const li = document.createElement("li");
  li.textContent = car;
  ulCars.appendChild(li);
}
printHereDiv.appendChild(ulCars);

// 1.4 Divs con h4 e img para cada elemento del array
const countryImages = [
  { title: "Random title", imgUrl: "https://picsum.photos/300/200?random=1" },
  { title: "Random title", imgUrl: "https://picsum.photos/300/200?random=2" },
  { title: "Random title", imgUrl: "https://picsum.photos/300/200?random=3" },
  { title: "Random title", imgUrl: "https://picsum.photos/300/200?random=4" },
  { title: "Random title", imgUrl: "https://picsum.photos/300/200?random=5" },
];

const container = document.createElement("div");
container.id = "image-container";

for (const item of countryImages) {
  const div = document.createElement("div");
  div.classList.add("image-card");

  const h4 = document.createElement("h4");
  h4.textContent = item.title;

  const img = document.createElement("img");
  img.src = item.imgUrl;
  img.alt = item.title;

  div.appendChild(h4);
  div.appendChild(img);
  container.appendChild(div);
}

document.body.appendChild(container);

// 1.5 Botón que elimina el último div del contenedor
const btnRemoveLast = document.createElement("button");
btnRemoveLast.textContent = "Eliminar último";
btnRemoveLast.addEventListener("click", () => {
  const cards = container.querySelectorAll(".image-card");
  if (cards.length > 0) {
    cards[cards.length - 1].remove();
  }
});
document.body.appendChild(btnRemoveLast);

// 1.6 Botón en cada div para eliminar ese elemento
const cards = container.querySelectorAll(".image-card");
cards.forEach((card) => {
  const btn = document.createElement("button");
  btn.textContent = "Eliminar";
  btn.addEventListener("click", () => {
    card.remove();
  });
  card.appendChild(btn);
});
