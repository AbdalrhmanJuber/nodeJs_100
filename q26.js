import { Buffer } from "buffer";
const buf1 = Buffer.from("Hello");
const buf2 = Buffer.from("World");

const combined = Buffer.concat([buf1, buf2]);

console.log(combined.toString());
