// 3.1 Dado el siguiente array, devuelve un array con sus nombres utilizando .map().
function ej3_1() {
    const users = [
        {id: 1, name: 'Abel'},
        {id:2, name: 'Julia'},
        {id:3, name: 'Pedro'},
        {id:4, name: 'Amanda'}
    ];
    const nombres = users.map(user => user.name)
    console.log(nombres);
}
ej3_1();

/* 3.2 Dado el siguiente array, devuelve una lista que contenga los valores
de la propiedad .name y cambia el nombre a 'Anacleto' en caso de que
empiece por 'A'. */
function ej3_2() {
    const users = [
        {id: 1, name: 'Abel'},
        {id:2, name: 'Julia'},
        {id:3, name: 'Pedro'},
        {id:4, name: 'Amanda'}
    ];
    const nombres = users.map(user => user.name.startsWith("A") ? "Anacleto" : user.name)
    console.log(nombres);
}
ej3_2();

/* 3.3 Dado el siguiente array, devuelve una lista que contenga los valores
de la propiedad .name y añade al valor de .name el string ' (Visitado)'
cuando el valor de la propiedad isVisited = true. */
function ej3_3() {
    const cities = [
        {isVisited:true, name: 'Tokyo'},
        {isVisited:false, name: 'Madagascar'},
        {isVisited:true, name: 'Amsterdam'},
        {isVisited:false, name: 'Seul'}
    ];
    const citiesNew = cities.map(city => city.isVisited == true ? city.name.concat(' Visitado') : city.name);
    console.log(citiesNew);
}
ej3_3();

