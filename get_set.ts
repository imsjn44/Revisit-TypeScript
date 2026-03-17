class empInfo {
  _name: string = "Sujan";
  _email: string = "sujan@test.com";

  get name(): string {
    return "Mr. " + this._name;
  }

  set email(val: string) {
    this._email = "emp_" + val;
  }
}

var emp1 = new empInfo();

emp1.email = "sujan@test.com";
console.log(emp1._email);
console.log(emp1.name);
