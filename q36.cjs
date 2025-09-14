const http = require("http");

const server = http.createServer((req, res) => {
  if (req.method === "POST" && req.url === "/sum") {
    let body = "";

    req.on("data", (chunk) => {
      body += chunk;
    });

    req.on("end", () => {
      try {
        const { a, b } = JSON.parse(body);
        const sum = a + b;
        res.writeHead(200, { "Content-Type": "application/json" });
        res.end(JSON.stringify({ sum }));
      } catch (err) {
        res.writeHead(400, { "Content-Type": "application/json" });
        res.end(JSON.stringify({ error: "Incalid JSON" }));
      }
    });
  } else {
    res.writeHead(400, { "Content-Type": "application/json" });
    res.end(JSON.stringify({ error: "Incalid JSON" }));
  }
});

server.listen(3000, () => {
  console.log("Server running a t http://localhost:3000");
});
