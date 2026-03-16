function fruits(): string {
  return "apple";
}

function noReturn(): void {}

function complex(): number | string {
  //sometime void sometime number

  let data = 10;
  let type = "age";
  let name = "Sujan";
  if (type == "age") {
    return data;
  } else {
    return name;
  }
}
