// function test1() {
//   setTimeout(() => {
//     console.log("test1");
//   }, 2000);
// }
function complexLogic() {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            resolve({
                name: "Sujan",
                id: 10,
                email: "sujan@test.com",
            });
        }, 2000);
    });
}
complexLogic().then((data) => {
    console.log(data);
});
export {};
