/*6.1 Dado el siguiente array, haz una suma de todos las notas de los examenes de
los alumnos usando la función .reduce(). */

const exams = [
    {name: 'Yuyu Cabeza Crack', score: 5},
    {name: 'Maria Aranda Jimenez', score: 1},
    {name: 'Cristóbal Martínez Lorenzo', score: 6},
    {name: 'Mercedez Regrera Brito', score: 7},
    {name: 'Pamela Anderson', score: 3},
    {name: 'Enrique Perez Lijó', score: 6},
    {name: 'Pedro Benitez Pacheco', score: 8},
    {name: 'Ayumi Hamasaki', score: 4},
    {name: 'Robert Kiyosaki', score: 2},
    {name: 'Keanu Reeves', score: 10}
];

function ej6_1() {
    const sum = exams.reduce((suma, acc) => suma + acc.score, 0);
    console.log(sum);
}
ej6_1();
/*6.2 Dado el mismo array, haz una suma de todos las notas de los examenes de los
alumnos que esten aprobados usando la función .reduce(). */

function ej6_2() {
    const sum = exams.reduce((suma, acc) => acc.score >= 5 ? suma + acc.score : suma, 0);
    console.log(sum);
}
ej6_2();

/* 6.3 Dado el mismo array, haz la media de las notas de todos los examenes .reduce(). */

function ej6_3() {
    let i = 0;
    const sum = exams.reduce((suma, acc) => {i++; if (i == exams.length) {return (suma + acc.score) / i;} else {return suma + acc.score;}}, 0);
    console.log(sum);
}
ej6_3();