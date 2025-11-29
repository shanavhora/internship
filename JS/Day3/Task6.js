let product = {
  name: "Laptop",
  price: 50000,
  brand: "Dell"
};

product.price = 48000;
product.discount = 10;
delete product.brand;

console.log(product);