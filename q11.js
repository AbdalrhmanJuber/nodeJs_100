import { URL } from 'url'; 

const u = new URL("https://example.com/api?x=10&y=test");
const x = u.searchParams.get("x");
const y = u.searchParams.get("y"); 

console.log("x:", x, "y:", y);

