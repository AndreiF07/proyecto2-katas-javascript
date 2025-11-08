const body = document.querySelector("body");

//1.1 Basandote en el array siguiente, crea una lista ul > li dinámicamente en el html que imprima cada uno de los paises.
const ej1 = () => {
    const countries = ['Japón', 'Nicaragua', 'Suiza', 'Australia', 'Venezuela'];
    let ul = document.createElement("ul");
    for (const country of countries) {
        let li = document.createElement("li");
        li.textContent = country;
        ul.appendChild(li);
    }
    body.appendChild(ul);
};
ej1();

//1.2 Elimina el elemento que tenga la clase .fn-remove-me.
const ej2 = () => {
    document.querySelector(".fn-remove-me").remove();
};
ej2();

//1.3 Utiliza el array para crear dinamicamente una lista ul > li de elementos en el div de html con el atributo data-function="printHere".
const cars = ['Mazda 6', 'Ford fiesta', 'Audi A4', 'Toyota corola'];
const ej3 = () => {
    let div = document.querySelector('[data-function="printHere"]');
    let ul = document.createElement("ul");
    for (const car of cars) {
        let li = document.createElement("li");
        li.textContent = car;
        ul.appendChild(li);
    }
    div.appendChild(ul);
};
ej3();

//1.4 Crea dinamicamente en el html una serie de divs que contenga un elemento h4 para el titulo y otro elemento img para la imagen.
const countries = [
	{title: 'Random title', imgUrl: 'https://picsum.photos/300/200?random=1'},
	{title: 'Random title', imgUrl: 'https://picsum.photos/300/200?random=2'},
	{title: 'Random title', imgUrl: 'https://picsum.photos/300/200?random=3'},
	{title: 'Random title', imgUrl: 'https://picsum.photos/300/200?random=4'},
	{title: 'Random title', imgUrl: 'https://picsum.photos/300/200?random=5'}
];
const ej4 = () => {
    let i = 1;
    for(const country of countries) {
        let div = document.createElement("div");
        div.classList.add(`div${i}`);
        div.insertAdjacentHTML("afterbegin", `<h4>${country["title"]}</h4><img src="${country["imgUrl"]}">`)
        body.appendChild(div);
        i++;
    }
};
ej4();

//1.5 Basandote en el ejercicio anterior. Crea un botón que elimine el último elemento de la serie de divs.
const ej5 = () => {
    const button = document.createElement("button");
    button.textContent = "Borrar ultimo elemento";
    button.setAttribute("onclick", "borrarUltimoElemento()")
    body.appendChild(button);
};
ej5();

const borrarUltimoElemento = () => {
    // let Arraylength = countries.length;
    // for (let i = 1; i <= Arraylength; i++) {
    //     let div = document.querySelector(`.div${i}`);
    //     console.log(div)
    //     div.lastChild.remove();
    // }
    let divArray = [];
    for (const div of document.querySelectorAll("div")) {
        let contieneClaseDiv = Array.from(div.classList).some(clase => clase.startsWith("div"));
        if (contieneClaseDiv) {
            div.lastChild.remove();
        }
    }
};

//1.6 Basandote en el ejercicio anterior. Crea un botón para cada uno de los divs que elimine ese mismo elemento del html.
const ej6 = () => {
    for (const div of document.querySelectorAll("div")) {
        const button = document.createElement("button");
        button.textContent = "Borrar";
        button.setAttribute("onclick", "parentElement.remove()");
        div.appendChild(button);
    };
};
ej6();
