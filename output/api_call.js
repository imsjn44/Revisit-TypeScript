async function apiCallHandling() {
    const result = await fetch("https://jsonplaceholder.typicode.com/todos");
    const data = await result.json();
    return data;
}
apiCallHandling().then((data) => {
    console.log(data);
});
export {};
