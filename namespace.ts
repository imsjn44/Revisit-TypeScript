export namespace UserNameSpace {
  export class Auth {
    login() {
      console.log("User login function");
    }
  }

  export function getList() {
    console.log("List of users", apiURL);
  }

  const apiURL = "http://localhost:hgda";
}

namespace AdminNameSpace {
  class Auth {
    login() {
      console.log("User login function");
    }
  }

  function getList() {
    console.log("List of users");
  }
}
