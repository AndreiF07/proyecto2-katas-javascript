const body = document.querySelector("body");

//1.1 Añade un botón a tu html con el id btnToClick y en tu javascript añade el evento click que ejecute un console log con la información del evento del click
const ej1 = () => {
    let button = document.createElement("button");
    button.setAttribute("id", "btnToClick");
    button.textContent = "Evento";
    body.appendChild(button);
};
ej1();
let showEvent = (event) => {
    console.log(event);
}
document.getElementById("btnToClick").addEventListener("click", showEvent);


//1.2 Añade un evento 'focus' que ejecute un console.log con el valor del input.
// const showValue = (input) => {
    
// };
const ej2 = () => {
    let input = document.querySelector(".focus");
    input.addEventListener("focus", showValue);

    function showValue() {
    console.log(input.value);
}};
ej2();

//1.3 Añade un evento 'input' que ejecute un console.log con el valor del input.
const ej3 = () => {
    let input = document.querySelector(".value");
    input.addEventListener("input", showInput);

    function showInput(event) {
        console.log(event.target.value);
    }
};
ej3();