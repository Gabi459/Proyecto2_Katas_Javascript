// Ejercicio 13

const names = [
  "Peter",
  "Steve",
  "Tony",
  "Natasha",
  "Clint",
  "Logan",
  "Xabier",
  "Bruce",
  "Peggy",
  "Jessica",
  "Marc",
];

function nameFinder(nameList, value) {
  const index = nameList.indexOf(value);
  if (index !== -1) {
    console.log(true, index);
    return { found: true, position: index };
  } else {
    console.log(false);
    return { found: false };
  }
}

nameFinder(names, "Tony");    // true, 2
nameFinder(names, "Logan");   // true, 5
nameFinder(names, "Thanos");  // false
