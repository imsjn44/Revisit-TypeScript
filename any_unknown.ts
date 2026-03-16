// var value: string | number | string[] = "Sujan";

// value = 100;

// value = ["hi"];

var value: any = "Sujan";
value = 100;
value = ["hi"];
console.log(value);

//unknown
var value1: unknown = "anil";
value1 = 100;

value1 = ["sujan"];
value1 = {};
value1 = "Sujan Timalsina";

if (typeof value1 == "string") {
  console.log(value1.toUpperCase());
}
