// 2.1 Dado el siguiente array, crea una copia usando spread operators.
const pointsList = [32, 54, 21, 64, 75, 43]
const pointsListCopia = [...pointsList];
console.log(pointsListCopia);

//2.2 Dado el siguiente objeto, crea una copia usando spread operators.
const toy = {name: 'Bus laiyiar', date: '20-30-1995', color: 'multicolor'};
const toyCopia = {...toy}
console.log(toyCopia)

// 2.3 Dado los siguientes arrays, crea un nuevo array juntandolos usando spread operatos.
function ej2_3() {
    const pointsList = [32, 54, 21, 64, 75, 43];
    const pointsList2 = [54,87,99,65,32];
    const pointsList3 = [...pointsList, ...pointsList2];
    console.log(pointsList3);
}
ej2_3();

//2.4 Dado los siguientes objetos. Crea un nuevo objeto fusionando los dos con spread operators.
function ej2_4() {
    const toy = {name: 'Bus laiyiar', date: '20-30-1995', color: 'multicolor'};
    const toyUpdate = {lights: 'rgb', power: ['Volar like a dragon', 'MoonWalk']} 
    const object = {...toy, ...toyUpdate};
    console.log(object)
}
ej2_4();

//2.5 Dado el siguiente array. Crear una copia de él eliminando la posición 2 pero sin editar el array inicial. De nuevo, usando spread operatos.
const colors = ['rojo', 'azul', 'amarillo', 'verde', 'naranja'];
const newColors = colors.filter(color => color !== colors[2])
console.log(newColors);