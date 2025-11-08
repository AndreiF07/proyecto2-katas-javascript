const mixedElements = [
  6,
  1,
  "Marvel",
  1,
  "hamburguesa",
  "10",
  "Prometeo",
  8,
  "Hola mundo",
];
function averageWord(list) {
    let suma = 0;
    list.forEach (element => {
        if (typeof(element) === "number")
            suma += element
        else if (typeof(element) === "string")
            suma += element.length;
    });
    return suma;
} 
console.log(averageWord(mixedElements));