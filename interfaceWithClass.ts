interface CollegeDataType {
  name: string;
  displayTeacherName(): void;
}

class CollegeData implements CollegeDataType {
  name: string;
  constructor(cName: string) {
    this.name = cName;
  }
  displayTeacherName(): void {
    console.log("Sam", "Peter");
  }
}

var college1 = new CollegeData("KU");
console.log(college1.displayTeacherName());

console.log(college1);
