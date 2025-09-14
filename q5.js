console.log("A");

setTimeout(() => console.log("B"), 0);

process.nextTick(() => console.log("D"));

Promise.resolve().then(() => console.log("C"));

console.log("E");
