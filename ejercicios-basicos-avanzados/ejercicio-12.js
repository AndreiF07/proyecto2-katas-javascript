const duplicates = [
  'sushi',
  'pizza',
  'burger',
  'potatoe',
  'pasta',
  'ice-cream',
  'pizza',
  'chicken',
  'onion rings',
  'pasta',
  'soda'
];

function removeDuplicates(list) {
  const vistos = {};
  return list.filter(element => {
    if (!vistos[element]) {
      vistos[element] = 1;
      return true;
    }
    return false;
  });
}

console.log(removeDuplicates(duplicates));