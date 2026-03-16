type personTA = { name: string };
type personTB = { age: number };
type personTC = personTA & personTB; //interscetion
type personTD = personTA | personTB; //union

var personDataA: personTA = { name: "Sujan Timalsina" };
var personDataB: personTB = { age: 24 };

var personDataC: personTC = {
  name: "Sujan Timalsina",
  age: 24,
};
