//reusability

interface Info {
  name: string;
  age: number;
  college: string;
}
interface TeacherType extends Info {
  subject: string;
}
var studentObj: Info = {
  name: "Sujan",
  age: 24,
  college: "KU",
};

var teacherbj: TeacherType = {
  name: "Sam",
  age: 42,
  college: "KMC",
  subject: "Mathematics",
};
