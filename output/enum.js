var WhoType;
(function (WhoType) {
    WhoType["student"] = "student";
    WhoType["teacher"] = "teacher";
    WhoType["staff"] = "staff";
})(WhoType || (WhoType = {}));
var who = WhoType.teacher;
who = WhoType.staff;
console.log(WhoType.student);
var Fruit;
(function (Fruit) {
    Fruit["a"] = "apple";
    Fruit["b"] = "banana";
    Fruit["c"] = "mango";
})(Fruit || (Fruit = {}));
var myFruit = Fruit.a;
myFruit = Fruit.c;
console.log(myFruit);
var Roles;
(function (Roles) {
    Roles[Roles["admin"] = 0] = "admin";
    Roles[Roles["manager"] = 1] = "manager";
    Roles[Roles["qa"] = 2] = "qa";
    Roles[Roles["developer"] = 3] = "developer";
})(Roles || (Roles = {}));
var userRole = Roles.admin;
console.log(userRole); //output 0-index
export {};
