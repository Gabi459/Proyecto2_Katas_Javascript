// Ejercicio ES6+ 3

// 3.1 Array de nombres con .map()
const users = [
  { id: 1, name: "Abel" },
  { id: 2, name: "Julia" },
  { id: 3, name: "Pedro" },
  { id: 4, name: "Amanda" },
];

const names = users.map((user) => user.name);
console.log(names); // ["Abel", "Julia", "Pedro", "Amanda"]

// 3.2 Nombres, cambiando a 'Anacleto' los que empiezan por 'A'
const namesModified = users.map((user) =>
  user.name.startsWith("A") ? "Anacleto" : user.name
);
console.log(namesModified); // ["Anacleto", "Julia", "Pedro", "Anacleto"]

// 3.3 Nombres con ' (Visitado)' cuando isVisited = true
const cities = [
  { isVisited: true, name: "Tokyo" },
  { isVisited: false, name: "Madagascar" },
  { isVisited: true, name: "Amsterdam" },
  { isVisited: false, name: "Seul" },
];

const citiesResult = cities.map((city) =>
  city.isVisited ? city.name + " (Visitado)" : city.name
);
console.log(citiesResult);
