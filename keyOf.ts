type personT = {
  name: string;
  age: number;
  isEmp: boolean;
  city: string;
};

let personData: personT = {
  name: "Sujan Timalsina",
  age: 24,
  isEmp: false,
  city: "Hetauda",
};

type PersonX = keyof personT;
let personDataX: PersonX;
personDataX = "name";
personDataX = "age";
personDataX = "isEmp";

//object keys
let userX: keyof typeof personData = "name";
