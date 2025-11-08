async function getCharacters() {
    let characters = [];
    try {
        const response = await fetch("https://thronesapi.com/api/v2/Characters", { method: 'GET' });
        const data = await response.json();
        characters = data;
    } catch (error) {
        console.error(error)
    }
    return characters;
}

const body = document.querySelector("body");
const select = document.getElementById("character-list");

async function main() {
    const characters = await getCharacters(); 
    characters.forEach(character => {
        const option = document.createElement("option");
        option.textContent = character.fullName
        const imageData = document.createAttribute("data-image");
        imageData.value=character.imageUrl;
        option.setAttributeNode(imageData);
        select.appendChild(option);
    });
}

select.addEventListener("change", function(event) {
    const selectedOption = event.target.options[select.selectedIndex];
    imageUrl = selectedOption.dataset.image
    console.log(imageUrl);
    const img = document.querySelector(".character-image");
    img.src = imageUrl;
    img.alt = selectedOption.textContent;
});
main();