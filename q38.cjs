const http = require("http");

// Our middleware runner
function runMiddlewares(middlewares, req, res) {
  let index = 0;

  function next(err) {
    if (err) {
      res.statusCode = 500;
      return res.end("Middleware error: " + err);
    }

    const middleware = middlewares[index++];
    if (middleware) {
      middleware(req, res, next); // pass control to the middleware
    }
  }

  next(); // start chain
}

// Define some middleware
const middlewares = [
  (req, res, next) => {
    console.log("1) Logging middleware");
    req.startTime = Date.now();
    next(); // go to next middleware
  },
  (req, res, next) => {
    console.log("2) Auth middleware");
    if (req.url === "/forbidden") {
      return next("Not authorized"); // trigger error
    }
    next();
  },
  (req, res, next) => {
    console.log("3) Final handler");
    res.end(`Hello! Path: ${req.url}, Took: ${Date.now() - req.startTime}ms`);
  },
];

// Create server
const server = http.createServer((req, res) => {
  runMiddlewares(middlewares, req, res);
});

server.listen(3000, () => {
  console.log("Server running on http://localhost:3000");
});

