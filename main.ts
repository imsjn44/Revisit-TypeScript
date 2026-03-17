import Auth from "./inheritance.js";
import type UserInfoType from "./types/type";

class User extends Auth {}
var userInfo: UserInfoType = {
  name: "Sujan",
  email: "sujan@test.com",
  age: 24,
  password: "123456789",
};

var user1 = new User();
var result = user1.login(userInfo.name, userInfo.password);
console.log(result);
