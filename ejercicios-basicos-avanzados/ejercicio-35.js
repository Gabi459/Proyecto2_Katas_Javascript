// Ejercicio 35

const mutants = [
  { name: "Wolverine", power: "regeneration" },
  { name: "Magneto", power: "magnetism" },
  { name: "Professor X", power: "telepathy" },
  { name: "Jean Grey", power: "telekinesis" },
  { name: "Rogue", power: "power absorption" },
  { name: "Storm", power: "weather manipulation" },
  { name: "Mystique", power: "shape-shifting" },
  { name: "Beast", power: "superhuman strength" },
  { name: "Colossus", power: "steel skin" },
  { name: "Nightcrawler", power: "teleportation" },
];

function findMutantByPower(mutants, power) {
  const found = [];
  for (const mutant of mutants) {
    if (mutant.power === power) {
      found.push(mutant);
    }
  }
  if (found.length === 0) {
    return `No se encontró ningún mutante con el poder: ${power}`;
  } else if (found.length === 1) {
    return `Se encontró 1 mutante con el poder "${power}": ${found[0].name}`;
  } else {
    const names = found.map((m) => m.name).join(", ");
    return `Se encontraron ${found.length} mutantes con el poder "${power}": ${names}`;
  }
}

console.log(findMutantByPower(mutants, "telepathy"));
console.log(findMutantByPower(mutants, "flight"));
