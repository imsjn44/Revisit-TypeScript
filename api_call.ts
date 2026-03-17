type APIType = {
  userId: string;
  id: number;
  title: string;
  completed: boolean;
};

async function apiCallHandling(): Promise<APIType> {
  const result = await fetch("https://jsonplaceholder.typicode.com/todos");
  const data = await result.json();
  return data;
}

apiCallHandling().then((data: APIType) => {
  console.log(data);
});
