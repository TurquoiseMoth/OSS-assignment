class Product {
  static productCount = 0;

  constructor(id, name, price) {
    this.id = id;
    this.productName = name;
    this.price = price;
    Product.productCount++;
  }
  getDetails() {
    return `${this.productName} costs ${this.price}`;
  }
  updatePrice(newPrice) {
    this.price = newPrice;
  }
  static getProductCount() {
    return Product.productCount;
  }
}

class ShoppingCart {
  constructor(cartId) {
    this.cartId = cartId;
    this.items = [];
  }
  addItem(product) {
    this.items.push(product);
  }
  calculateTotal() {
    return this.items.reduce((total, p) => total + p.price, 0);
  }
}

class Order {
  constructor(orderId, items) {
    this.orderId = orderId;
    this.items = items;
    this.totalAmount = this.calculateTotal();
  }
  calculateTotal() {
    return this.items.reduce((total, p) => total + p.price, 0);
  }
  confirmOrder() {
    return `Order ${this.orderId} confirmed`;
  }
}

class User {
  constructor(userId, name, email) {
    this.userId = userId;
    this.name = name;
    this.email = email;
    this.cart = new ShoppingCart(1);
  }
  addToCart(product) {
    this.cart.addItem(product);
  }
  checkout() {
    return new Order(1, this.cart.items);
  }
}

// Create products
const productOne = new Product(1, "Intel core i7 HP Laptop", 500);
const productTwo = new Product(2, "IPhone 16", 300);
const productThree = new Product(3, "Playstation 5 Pro", 900);
const productFour = new Product(4, "JBL Wireless Speakers", 250);

// Create user and add products to cart
const user = new User(1, "Elvis", "somethingnice@gmail.com");
user.addToCart(productOne);
user.addToCart(productTwo);
user.addToCart(productThree);

// Display product details
console.log("=== Available Products ===");
console.log(productOne.getDetails());
console.log(productTwo.getDetails());
console.log(productThree.getDetails());
console.log(productFour.getDetails());

// Show cart total before checkout
console.log("\n=== Cart Summary ===");
console.log(`Cart total before checkout: $${user.cart.calculateTotal()}`);

// Process order
const order = user.checkout();
console.log("\n=== Order Processing ===");
console.log(order.confirmOrder());
console.log(`Order total: $${order.totalAmount}`);

// System statistics
console.log("\n=== System Statistics ===");
console.log("Total products created:", Product.getProductCount());
console.log(`${user.name} purchased ${productOne.productName} for $${productOne.price}`);
console.log(`${user.name} also purchased ${productTwo.productName} for $${productTwo.price}`);
console.log(`${user.name} also purchased ${productThree.productName} for $${productThree.price}`);
console.log(`Final order contains ${order.items.length} items`);
console.log(`Order total: $${order.totalAmount}`);
