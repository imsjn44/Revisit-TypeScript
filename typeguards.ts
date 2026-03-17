// let userDatas: number | string | boolean = 20;

// // userDatas = true;
// if (typeof userDatas == "boolean") {
//   console.log("this is boolean data type");
// } else if (typeof userDatas == "string") {
//   console.log("This is an string");
// } else {
//   console.log("This is a number");
// }

// function checkDataType(data: string | number) {
//   //   console.log(data);
//   if (typeof data == "number") {
//     console.log("This is a number");
//   } else {
//     console.log("This is a string");
//   }
// }

// checkDataType(57);
// checkDataType("Hello");

// class Product1 {}

// var product1 = new Product1();

// class Order1 {}

// var order1 = new Order1();

// function checkDetails(data: Order1 | Product1) {
//   if (data instanceof Order1) {
//     console.log("this is an order");
//   } else {
//     console.log("this is a product");
//   }
// }

// checkDetails(order1);

interface userInfo {
  id: number;
  email: string;
}

interface userAddress {
  name: string;
  city: string;
}

var userData11: userInfo | userAddress = {
  name: "Sujan Timalsina",
  city: "Hetauda",
};
var userData22: userInfo | userAddress = {
  id: 100,
  email: "sujan@test.com",
};

function checkUserInfo(data: userInfo | userAddress) {
  if ((data as userAddress).name !== undefined) {
    console.log("This is a user address");
  } else {
    console.log("This is a user information");
  }
}

checkUserInfo(userData22);
``;
