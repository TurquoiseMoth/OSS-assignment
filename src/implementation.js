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
  static cartCount = 0;
  static idCounter = 1;

  constructor() {
    this.cartId = ShoppingCart.idCounter++;
    this.items = [];
    ShoppingCart.cartCount++;
  }

  addItem(product) {
    this.items.push(product);
  }

  removeItem(productId) {
    this.items = this.items.filter((item) => item.id !== productId);
  }

  calculateTotal() {
    return this.items.reduce((total, p) => total + p.price, 0);
  }

  static getCartCount() {
    return ShoppingCart.cartCount;
  }
}

class Order {
  static orderCount = 0;
  static idCounter = 1;

  constructor(items) {
    this.orderId = Order.idCounter++;
    this.items = items;
    this.totalAmount = this.calculateTotal();
    Order.orderCount++;
  }

  calculateTotal() {
    return this.items.reduce((total, p) => total + p.price, 0);
  }

  confirmOrder() {
    return `Order ${this.orderId} confirmed`;
  }

  getOrderSummary() {
    return {
      orderId: this.orderId,
      itemCount: this.items.length,
      total: this.totalAmount,
    };
  }

  static getOrderCount() {
    return Order.orderCount;
  }
}

class User {
  static userCount = 0;
  static idCounter = 1;

  constructor(name, email) {
    this.userId = User.idCounter++;
    this.name = name;
    this.email = email;
    this.cart = new ShoppingCart();
    User.userCount++;
  }

  addToCart(product) {
    this.cart.addItem(product);
  }

  removeFromCart(productId) {
    this.cart.removeItem(productId);
  }

  checkout() {
    const order = new Order([...this.cart.items]);
    this.cart.items = []; // Clear cart after checkout
    return order;
  }

  getUserInfo() {
    return {
      userId: this.userId,
      name: this.name,
      email: this.email,
      cartItems: this.cart.items.length,
    };
  }

  static getUserCount() {
    return User.userCount;
  }
}

// Create products
const productOne = new Product(1, "Intel core i7 HP Laptop", 500);
const productTwo = new Product(2, "IPhone 16", 300);
const productThree = new Product(3, "Playstation 5 Pro", 900);
const productFour = new Product(4, "JBL Wireless Speakers", 250);

// Create shopping cart
const cart = new ShoppingCart();
cart.addItem(productOne);
cart.addItem(productTwo);

// Create order
const order = new Order([productThree]);

// Create user
const user = new User("Elvis", "somethingnice@gmail.com");
user.addToCart(productFour);

// Display all class instances and method calls
console.log("=== PRODUCT CLASS METHODS ===");
console.log(productOne.getDetails());
console.log(productTwo.getDetails());
productOne.updatePrice(550);
console.log("Updated laptop price:", productOne.getDetails());
console.log("Total products created:", Product.getProductCount());

console.log("\n=== SHOPPING CART CLASS METHODS ===");
console.log("Cart ID:", cart.cartId);
console.log("Cart total:", cart.calculateTotal());
cart.addItem(productThree);
console.log("After adding item, cart total:", cart.calculateTotal());
cart.removeItem(2); // Remove iPhone
console.log("After removing item, cart total:", cart.calculateTotal());
console.log("Total carts created:", ShoppingCart.getCartCount());

console.log("\n=== ORDER CLASS METHODS ===");
console.log(order.confirmOrder());
console.log("Order summary:", order.getOrderSummary());
console.log("Total orders created:", Order.getOrderCount());

console.log("\n=== USER CLASS METHODS ===");
console.log("User info:", user.getUserInfo());
console.log("User cart total:", user.cart.calculateTotal());
const userOrder = user.checkout();
console.log("User checkout:", userOrder.confirmOrder());
console.log(
  "User cart after checkout (should be empty):",
  user.cart.items.length,
);
console.log("Total users created:", User.getUserCount());

console.log("\n=== FINAL SYSTEM STATISTICS ===");
console.log("Products:", Product.getProductCount());
console.log("Carts:", ShoppingCart.getCartCount());
console.log("Orders:", Order.getOrderCount());
console.log("Users:", User.getUserCount());
