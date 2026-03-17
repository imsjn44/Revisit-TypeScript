// let userDatas: number | string | boolean = 20;
var userData11 = {
    name: "Sujan Timalsina",
    city: "Hetauda",
};
var userData22 = {
    id: 100,
    email: "sujan@test.com",
};
function checkUserInfo(data) {
    if (data.name !== undefined) {
        console.log("This is a user address");
    }
    else {
        console.log("This is a user information");
    }
}
checkUserInfo(userData22);
``;
export {};
