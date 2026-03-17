class Product {
    name;
    price;
    pId;
    inCart = false;
    isOrdered = false;
    constructor(name, price, pId) {
        ((this.name = name), (this.price = price));
        this.pId = pId;
    }
    addToCart() {
        this.inCart = true;
    }
    buyProduct() {
        if (this.inCart) {
            return `product ${this.name} is ordered in ${this.price}`;
        }
        else {
            return `no product in cart`;
        }
    }
}
var products = new Product("Samsung", 100000, 101);
// products.addToCart();
// var final = products.buyProduct();
// console.log(final);
class Order extends Product {
    constructor() {
        super("laptop", 100000, 504);
    }
    getPrice() {
        return this.price;
    }
}
// console.log(products.name);
// console.log(products.price);
var order = new Order();
console.log(order);
console.log(order.getPrice());
export {};
