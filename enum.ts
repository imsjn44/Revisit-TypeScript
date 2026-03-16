enum WhoType {
  student = "student",
  teacher = "teacher",
  staff = "staff",
}
var who: WhoType = WhoType.teacher;
who = WhoType.staff;
console.log(WhoType.student);

enum Fruit {
  a = "apple",
  b = "banana",
  c = "mango",
}

var myFruit: Fruit = Fruit.a;
myFruit = Fruit.c;
console.log(myFruit);

enum Roles {
  admin, //0
  manager, //1
  qa, //2
  developer, //3
}

var userRole: Roles = Roles.admin;
console.log(userRole); //output 0-index
