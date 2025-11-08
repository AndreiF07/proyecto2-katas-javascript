// 2.1 Inserta dinamicamente en un html un div vacio con javascript.
let body = document.querySelector("body");
const ej21 = () => {
    let div = document.createElement("div");
    body.appendChild(div);
};
ej21();

// 2.2 Inserta dinamicamente en un html un div que contenga una p con javascript.
const ej22 = () => {
    body.insertAdjacentHTML("beforeend", "<div><p>P Creado</p></div>");
};
ej22();


// 2.3 Inserta dinamicamente en un html un div que contenga 6 p utilizando un loop con javascript.
const ej23 = () => {
    let div = document.createElement("div");
    for (let i = 0; i < 6; i++) {
        div.appendChild(document.createElement("p"));
    }
    body.appendChild(div);
};
ej23();

// 2.4 Inserta dinamicamente con javascript en un html una p con el texto 'Soy dinámico!'.
const ej24 = () => {
    let p = document.createElement("p");
    p.textContent = "Soy dinámico!";
    body.appendChild(p);
};
ej24();

// 2.5 Inserta en el h2 con la clase .fn-insert-here el texto 'Wubba Lubba dub dub'.
document.querySelector("h2.fn-insert-here").textContent = "Wubba Lubba dub dub";

// 2.6 Basandote en el siguiente array crea una lista ul > li con los textos del array.
const ej26 = () => {
    const apps = ['Facebook', 'Netflix', 'Instagram', 'Snapchat', 'Twitter'];
    let ul = document.createElement("ul");
    for (const app of apps) {
        let li = document.createElement("li");
        li.textContent = app;
        ul.appendChild(li);
    }
    body.appendChild(ul)
};
ej26();

// 2.7 Elimina todos los nodos que tengan la clase .fn-remove-me
const ej27 = () => {
    let nodos = document.querySelectorAll(".fn-remove-me");
    nodos.forEach(nodo => {
        nodo.remove();
    });
}
ej27();

// 2.8 Inserta una p con el texto 'Voy en medio!' entre los dos div.
// Recuerda que no solo puedes insertar elementos con .appendChild.
const ej28 = () => {
    let div = document.querySelector("div");
    div.insertAdjacentHTML("afterend", "<p>Voy en medio!</p>")
}
ej28();

// 2.9 Inserta p con el texto 'Voy dentro!', dentro de todos los div con la clase .fn-insert-here

const ej29 = () => {
    let divs = document.querySelectorAll("div.fn-insert-here");
    divs.forEach(div => {
        let p = document.createElement("p");
        p.textContent = "Voy dentro!";
        div.appendChild(p);
    });
};
ej29();