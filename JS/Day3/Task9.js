let cart = [
  { name: "Shoes", price: 2000, qty: 2 },
  { name: "Watch", price: 1500, qty: 1 },
  { name: "Bag", price: 1000, qty: 3 }
];

let total = 0;

for (let item of cart) {
  total += item.price * item.qty;
}

console.log("Total Bill:", total);