class Product {
  private name: string;
  protected price: number;
  pId: number;
  inCart: boolean = false;
  isOrdered: boolean = false;

  constructor(name: string, price: number, pId: number) {
    ((this.name = name), (this.price = price));
    this.pId = pId;
  }

  addToCart(): void {
    this.inCart = true;
  }

  buyProduct(): string {
    if (this.inCart) {
      return `product ${this.name} is ordered in ${this.price}`;
    } else {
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

  getPrice(): number {
    return this.price;
  }
}
// console.log(products.name);
// console.log(products.price);
var order = new Order();
console.log(order);
console.log(order.getPrice());
