interface CollegeType {
  name: string;
  location: string;
  students: number;
  branch?: number;
}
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

var collegeData8: Omit<CollegeType, "branch"> = {
  name: "PU",
  location: "Pokhara",
  students: 1400,
};

type APIStatus = "loading" | "error" | "pending" | "success";

var APICall: Exclude<APIStatus, "pending"> = "success";
APICall = "loading";
APICall = "error";
// APICall = "pending";

var APICall2: Extract<APIStatus, "error" | "success"> = "success";
// APICall2 = "pending";

type RandomType = string | number | undefined | null | string[];

var randomData: NonNullable<RandomType> = "hello";
// randomData = null;

type Roles = "Admin" | "User" | "Guest";

var siteRoleOptions: Roles = "Admin";
var RoleName: Record<Roles, string> = {
  Admin: "Sujan",
  User: "Ram",
  Guest: "Peter",
};
