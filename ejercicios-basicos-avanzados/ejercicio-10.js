const numbers = [12, 21, 38, 5, 45, 37, 6];
function average(numberList) {
    return numberList.reduce((suma, actual) => suma + actual) / numberList.length;
}
console.log(average(numbers));