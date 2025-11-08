const products = [
  "Camiseta de Metallica",
  "Pantalón vaquero",
  "Gorra de beisbol",
  "Camiseta de Basket",
  "Cinturón de Orión",
  "AC/DC Camiseta",
];

products.forEach(elemento => {
  if (elemento.includes("Camiseta")) {
    console.log(elemento);
  }
});