var studentData: string | number | [] = "Sujan";
studentData = 20;
studentData = [];
function fruitsData(): string | string[] | number {
  var item = 1;
  if (item > 1) {
    return ["apple", "banana"];
  }
  return "orange";
}

console.log(fruitsData);

function studentInfo(name: string | number | boolean) {
  return name;
}
studentInfo("Sujan");
studentInfo(13);
