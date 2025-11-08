const names = [
  'Peter',
  'Steve',
  'Tony',
  'Natasha',
  'Clint',
  'Logan',
  'Xabier',
  'Bruce',
  'Peggy',
  'Jessica',
  'Marc'
];
function nameFinder(nameList, name) {
    if (nameList.includes(name)) {
        console.log(true);
        console.log(nameList.indexOf(name));
    } else
        console.log(false);

}
nameFinder(names, "Marc");