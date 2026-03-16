// var userData: {
//   name: string;
//   age: number;
//   company: string;
// } = {
//   name: "Sujan",
//   age: 30,
//   company: "Cedargate technologies",
// console.log(userData);
// userData.name = "Sam";
// console.log(userData);
// var userData: {
//   // name: string;
//   // age: number;
//   // company: string | undefined;
//   [key: string]: string | number | undefined;
// } = {
//   name: "Sujan",
//   age: 30,
//   company: undefined,
// };
// userData.company = "Leapfrog";
// userData.age = 50;

// console.log(userData);
var userData: {
  name: string;
  age: number;
  company: string;
  address: {
    houseNo: string;
    sector: string;
    city: string;
  };
} = {
  name: "Sujan",
  age: 30,
  company: "Cedargate technologies",
  address: {
    houseNo: "3112 ggt",
    sector: "70-A",
    city: "KTM",
  },
};
console.log(userData);
