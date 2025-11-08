function findArrayIndex(array, text) {
    return array.indexOf(text);
}

function removeItem(array, text) {
    let index = findArrayIndex(array, text);
    array.splice(index, 1);
    return array;
}

const mainCharacters = [
  "Luke",
  "Leia",
  "Han Solo",
  "Chewbacca",
  "Rey",
  "Anakin",
  "Obi-Wan",
];

// findArrayIndex(mainCharacters, "Chewbacca");
console.log(removeItem(mainCharacters, "Rey"));