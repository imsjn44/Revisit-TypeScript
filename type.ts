type personaData = { name: string; email: string };

interface a {
  name: string;
}

interface b extends a {
  email: string;
}

interface c extends b {}
var empData: personaData = {
  name: "Sujan",
  email: "iamsjn44@gmail.com",
};
var studentData: personaData = {
  name: "Sujan",
  email: "iamsjn44@gmail.com",
};
