class empInfo {
    _name = "Sujan";
    _email = "sujan@test.com";
    get name() {
        return "Mr. " + this._name;
    }
    set email(val) {
        this._email = "emp_" + val;
    }
}
var emp1 = new empInfo();
emp1.email = "sujan@test.com";
console.log(emp1._email);
console.log(emp1.name);
export {};
