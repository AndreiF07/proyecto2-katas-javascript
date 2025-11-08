const fruits = ["Strawberry", "Banana", "Orange", "Apple"];

const foodSchedule = [
  { name: "Heura", isVegan: true },
  { name: "Salmon", isVegan: false },
  { name: "Tofu", isVegan: true },
  { name: "Burger", isVegan: false },
  { name: "Rice", isVegan: true },
  { name: "Pasta", isVegan: true },
];
let i = 0;
for (const food of foodSchedule) {
    if (!food.isVegan) {
        food.isVegan = true;
        food.name = fruits[i];
        i++;
    }
}

console.log(foodSchedule);