function getRandomNumber(max) {
    return Math.floor(Math.random() * max) + 1;
}
const randomNumber = getRandomNumber(151);
const url = "https://pokeapi.co/api/v2/pokemon/" + randomNumber;
const image = document.querySelector(".random-image");

async function getPokemonInfo(randomNumber) {
    try {
        const response = await fetch(url);
        const data = await response.json();
        const imageUrl = data.sprites.front_default;
        image.src = imageUrl;
    } catch(error) {
        console.error(error)
    }
}

getPokemonInfo(randomNumber);