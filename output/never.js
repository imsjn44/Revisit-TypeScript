function logoFunction() {
    //   console.log("loop");
    //   return undefined;
    while (true) {
        console.log("loop");
    } //never stops
    //   function simple(): never {
    //     console.log("simple");
    //   } //cant use never because code is reachable
    function commonError() {
        throw new Error("Error detected");
    }
}
export {};
