export default class Auth {
  login(name: String, password: string) {
    if (name && password) {
      return `Logged in`;
    } else {
      return "Error logging in";
    }
  }
}

class Student extends Auth {
  result(marks: number) {
    if (marks > 33) {
      return "pass";
    } else {
      return "fail";
    }
  }
}

var s1 = new Student();

console.log(s1.result(60));

class Teacher extends Auth {
  subject(subject: string) {
    return `he teaches ${subject}`;
  }
}

var t1 = new Teacher();
console.log(t1.login("Sam", "123456"));

console.log(t1.subject("Science"));
