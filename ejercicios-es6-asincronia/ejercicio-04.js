// Ejercicio ES6+ 4

const ages = [22, 14, 24, 55, 65, 21, 12, 13, 90];

// 4.1 Mayores de 18
const over18 = ages.filter((age) => age > 18);
console.log(over18);

// 4.2 Números pares
const evenNumbers = ages.filter((age) => age % 2 === 0);
console.log(evenNumbers);

// 4.3 Streamers con gameMorePlayed = 'League of Legends'
const streamers = [
  { name: "Rubius", age: 32, gameMorePlayed: "Minecraft" },
  { name: "Ibai", age: 25, gameMorePlayed: "League of Legends" },
  { name: "Reven", age: 43, gameMorePlayed: "League of Legends" },
  { name: "AuronPlay", age: 33, gameMorePlayed: "Among Us" },
];

const lolStreamers = streamers.filter(
  (streamer) => streamer.gameMorePlayed === "League of Legends"
);
console.log(lolStreamers);

// 4.4 Streamers que incluyen 'u' en su nombre
const streamersWithU = streamers.filter((streamer) =>
  streamer.name.includes("u")
);
console.log(streamersWithU);

// 4.5 Streamers con 'Legends' en gameMorePlayed, en mayúsculas si age > 35
const legendsStreamers = streamers
  .filter((streamer) => streamer.gameMorePlayed.includes("Legends"))
  .map((streamer) => ({
    ...streamer,
    gameMorePlayed:
      streamer.age > 35
        ? streamer.gameMorePlayed.toUpperCase()
        : streamer.gameMorePlayed,
  }));
console.log(legendsStreamers);
