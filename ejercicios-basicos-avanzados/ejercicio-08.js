const avengers = [
  "Hulk",
  "Thor",
  "Iron Man",
  "Captain A.",
  "Spiderman",
  "Captain M.",
];
function findLongestWord(stringList) {
    return stringList.reduce((longest, current) => 
        current.length > longest.length ? current : longest
    );
}
console.log(findLongestWord(avengers)); 
