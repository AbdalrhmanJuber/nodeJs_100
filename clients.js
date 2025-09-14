const response = await fetch("http://localhost:3000/sum", {
  method: "POST",
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify({ a: 5, b: 7 }),
});

const data = await response.json();
console.log(data); 

