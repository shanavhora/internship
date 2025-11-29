let list = [
  { name: "Laptop", price: 60000 },
  { name: "Phone", price: 20000 },
  { name: "Camera", price: 30000 }
];

for (let item of list) {
  if (item.name === "Camera") {
    console.log("Camera Price:", item.price);
  }
}