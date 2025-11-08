const albums = [
  "De Mysteriis Dom Sathanas",
  "Reign of Blood",
  "Ride the Lightning",
  "Painkiller",
  "Iron Fist",
];
let body = document.querySelector("body");
let ul = document.createElement("ul");
for (const album of albums) {
    let li = document.createElement("li");
    li.textContent = album;
    ul.appendChild(li);
}
body.appendChild(ul);