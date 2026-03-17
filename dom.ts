const headingEl = document.querySelector("h1")!;
console.log(headingEl?.classList);

const anchorEl = document.querySelector("a")!;
console.log(anchorEl?.href);

//Typecasting
var anchorElClass = document.querySelector(".anchorc")! as HTMLAnchorElement;
console.log(anchorElClass.href);
