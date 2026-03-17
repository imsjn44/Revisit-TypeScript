export var UserNameSpace;
(function (UserNameSpace) {
    class Auth {
        login() {
            console.log("User login function");
        }
    }
    UserNameSpace.Auth = Auth;
    function getList() {
        console.log("List of users", apiURL);
    }
    UserNameSpace.getList = getList;
    const apiURL = "http://localhost:hgda";
})(UserNameSpace || (UserNameSpace = {}));
var AdminNameSpace;
(function (AdminNameSpace) {
    class Auth {
        login() {
            console.log("User login function");
        }
    }
    function getList() {
        console.log("List of users");
    }
})(AdminNameSpace || (AdminNameSpace = {}));
