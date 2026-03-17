class CollegeData {
    name;
    constructor(cName) {
        this.name = cName;
    }
    displayTeacherName() {
        console.log("Sam", "Peter");
    }
}
var college1 = new CollegeData("KU");
console.log(college1.displayTeacherName());
console.log(college1);
export {};
