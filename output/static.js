class Company {
    static name = "Google";
    static getName() {
        return "Google and youtube";
    }
}
var c1 = new Company();
// console.log(c1.name);
console.log(Company.name); //static helps to make attributes part of class for memory efficiency
console.log(Company.getName());
export {};
