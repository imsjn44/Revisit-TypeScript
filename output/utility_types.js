// //partial-not all dt are mandatory
// let collegeData15: Partial<CollegeType> = {
//   name: "KU",
//   location: "Dhulikhel",
//   students: 1200,
// };
// function getCollegeData(data: Partial<CollegeType>) {
//   return data;
// }
// function getCollegeData2(data: Required<CollegeType>) {
//   return data;
// }
// getCollegeData({ name: "KMC", location: "Bagbazaar" });
// getCollegeData2({
//   name: "KMC",
//   location: "Bagbazaar",
//   students: 2000,
//   branch: 6, //barnch is poptional but required
// });
// var collegeData4: Readonly<CollegeType> = {
//   name: "KIEC",
//   location: "Hetauda",
//   students: 400,
//   branch: 5,
// };
// // collegeData4.name = "Cambridge";
// var collegeData5: Pick<CollegeType, "name" | "location"> = {
//   name: "TU",
//   location: "Kritipur",
// };
var collegeData8 = {
    name: "PU",
    location: "Pokhara",
    students: 1400,
};
var APICall = "success";
APICall = "loading";
APICall = "error";
// APICall = "pending";
var APICall2 = "success";
var randomData = "hello";
var siteRoleOptions = "Admin";
var RoleName = {
    Admin: "Sujan",
    User: "Ram",
    Guest: "Peter",
};
export {};
