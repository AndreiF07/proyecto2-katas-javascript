const toys = [
    {id: 5, name: 'Transformers'},
    {id: 11, name: 'LEGO'},
    {id: 23, name: 'Hot Wheels'},
    {id: 40, name: 'Rascador de gato'},
    {id: 40, name: 'FurReal Friends gato interactivo'},
    {id: 60, name: 'Nerf Blaster'},
    {id: 71, name: 'Sylvanian Families - Familia gato'}
];

let toysToDelete = [];
for (const toy of toys) {
    if (toy.name.includes("gato")){
        toysToDelete.push(toy);
    }
}

const toysSinGatos = toys.filter(toy => !toysToDelete.includes(toy))
console.log(toysSinGatos);