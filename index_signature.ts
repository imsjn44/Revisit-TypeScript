// type userType14 = {
//   //   phone: number;
//   //   id: number;
//   //   marks: number;
//   //   age: number;
//   //   semester: number;

//   [key: string]: number | string;
// };

// var userData14: userType14 = {
//   phone: 9999,
//   id: 10,
//   marks: 99,
//   age: 16,
//   semester: 3,
//   name: "Rahul",
// };
type userType14 = {
  //   phone: number;
  //   id: number;
  //   marks: number;
  //   age: number;
  //   semester: number;

  //imp and required
  name: string;
  id: number;
  phone: number;
  readonly [key: string]: number | string;
};

var userData14: userType14 = {
  phone: 9999,
  id: 10,
  marks: 99,
  age: 16,
  semester: 3,
  name: "Rahul",
};

// userData14.houseNo = "House-3341";//readonly so cant add new one
