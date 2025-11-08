// 1.1 Usa querySelector para mostrar por consola el botón con la clase .showme
console.log(document.querySelector(".showme"));

// 1.2 Usa querySelector para mostrar por consola el h1 con el id #pillado
console.log(document.querySelector("h1#pillado"))

// 1.3 Usa querySelector para mostrar por consola todos los p
let ps = document.querySelectorAll("p");
ps.forEach(p => {console.log(p)});

// 1.4 Usa querySelector para mostrar por consola todos los elementos con la clase.pokemon
let clasePokemon = document.querySelectorAll(".pokemon");
clasePokemon.forEach(pokemon => console.log(pokemon));

// 1.5 Usa querySelector para mostrar por consola todos los elementos con el atributo data-function="testMe".
let testMe = document.querySelectorAll('[data-function="testMe"]');
testMe.forEach(test => console.log(test));

// 1.6 Usa querySelector para mostrar por consola el 3 personaje con el atributo data-function="testMe".
let tercerTestMe = document.querySelectorAll('[data-function="testMe"]')[2];
console.log(tercerTestMe);