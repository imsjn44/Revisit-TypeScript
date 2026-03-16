//generates unique values
//unique and constant
// var sym = Symbol();
// var sym1 = Symbol();
// var sym3 = Symbol("abc");
// var sym4 = Symbol("abc");
// console.log(sym == sym1);
// console.log(sym3 == sym4);
const dId = Symbol("id");
const obj = {
    [dId]: 100,
    name: "Sujan Timalsina",
};
console.log(obj[dId]);
export {};
