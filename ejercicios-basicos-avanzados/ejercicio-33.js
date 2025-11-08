const capitals = {
  Spain: 'Madrid',
  France: 'Paris',
  Italy: 'Rome',
  Germany: 'Berlin',
  Portugal: 'Lisbon',
  Poland: 'Warsaw',
  Greece: 'Athens',
  Austria: 'Vienna',
  Hungary: 'Budapest',
  Ireland: 'Dublin'
};

function getCapital(country) {
    if (!capitals[country]) {
        console.log(`"${country}" no está en la lista`);
    } else {
        console.log(`La capital de ${country} es ${capitals[country]}`)
    }
}
getCapital("Portugal");