// function test1() {
//   setTimeout(() => {
//     console.log("test1");
//   }, 2000);
// }

// function test2() {
//   console.log("test2");
// }

// test1();
// test2();

// function complexLogic(): Promise<string> {
//   return new Promise((resolve, reject) => {
//     setTimeout(() => {
//       resolve("Result!!!!!!");
//     }, 2000);
//   });
// }

// complexLogic().then((data: string) => {
//   console.log(data);
//   //   test2();
// });

// function test2() {
//   console.log("test2");
// }

type resultType = {
  name: string;
  id: number;
  email: string;
};

function complexLogic(): Promise<resultType> {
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

complexLogic().then((data: resultType) => {
  console.log(data);
});
