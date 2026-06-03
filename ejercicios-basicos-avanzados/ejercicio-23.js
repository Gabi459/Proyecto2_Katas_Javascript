// Ejercicio 23

const movies = [
  { name: "Titan A.E.", durationInMinutes: 130 },
  { name: "Nightmare before Christmas", durationInMinutes: 225 },
  { name: "Inception", durationInMinutes: 165 },
  { name: "The Lord of the Rings", durationInMinutes: 967 },
  { name: "Star Wars: A New Hope", durationInMinutes: 214 },
  { name: "Terminator", durationInMinutes: 140 },
  { name: "Spirited Away", durationInMinutes: 80 },
  { name: "The Matrix", durationInMinutes: 136 },
  { name: "Amélie", durationInMinutes: 110 },
  { name: "Eternal Sunshine of the Spotless Mind", durationInMinutes: 108 },
];

const shortMovies = [];   // menos de 100 minutos
const mediumMovies = [];  // entre 100 y 200 minutos
const longMovies = [];    // más de 200 minutos

for (const movie of movies) {
  if (movie.durationInMinutes < 100) {
    shortMovies.push(movie);
  } else if (movie.durationInMinutes < 200) {
    mediumMovies.push(movie);
  } else {
    longMovies.push(movie);
  }
}

console.log("Películas pequeñas (<100 min):", shortMovies);
console.log("Películas medianas (100-200 min):", mediumMovies);
console.log("Películas grandes (>200 min):", longMovies);
