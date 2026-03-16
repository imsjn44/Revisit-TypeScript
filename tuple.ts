//fixed no of elements
//specific data type for each index
let users: [number, string, boolean] = [10, "Sujan", false];
console.log(users);
let usersread: readonly [number, string, boolean] = [10, "Sujan", false];
console.log(users);

users.push("Hetauda");
console.log(users);
