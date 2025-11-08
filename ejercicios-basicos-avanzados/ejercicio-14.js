const words = [
  'code',
  'repeat',
  'eat',
  'sleep',
  'code',
  'enjoy',
  'sleep',
  'code',
  'enjoy',
  'sleep',
  'code'
];

function repeatCounter(list) {
    return list.reduce((contador, actual) => {
        if (contador[actual] === undefined) {
            contador[actual] = 0;  // Inicializa si no existe
        }
        contador[actual] += 1;
        return contador;
    }, {});
}
console.log(repeatCounter(words));