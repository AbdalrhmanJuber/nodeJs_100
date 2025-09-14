const http = require("http");
const { URL } = require("url");

const server = http.createServer((req, res) => {
  if (req.method === "GET" && req.url.startsWith("/greet")) {
    const myURL = new URL(req.url, `http://${req.headers.host}`);
    const name = myURL.searchParams.get("name") || "Guest";
    res.end(`Hello, ${name}`);
  } else {
    res.statusCode = 404;
    res.end("Not Found");
  }
});

server.listen(3000, () => {
  console.log("Server running at http://localhost:3000");
});
