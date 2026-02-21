const { sumRequestHandler } = require("../Lecture5-Test1/calculate-result");
const { calculateRequestHandler } = require("../Lecture5-Test1/Calculator");
const RequestHandler = (req, res) => {
  console.log(req.method,req.url);

  if (req.url === "/") {
    res.setHeader("Content-Type", "text/html");
    res.write(`<html>
      <head><title>Practice Set-1</title></head>
      <body>
        <h1>Welcome to the Home Page</h1>
        <a href="/calculator">Go to Calculator</a>
      </body>
    </html>`);
    return res.end();
  } else if (req.url.toLowerCase() === "/calculator") {
    return calculateRequestHandler(req, res);
  } else if (
    req.url.toLowerCase() === "/calculate-result" &&
    req.method === "POST"
  ) {
    return sumRequestHandler(req, res);
  }
  res.setHeader("Content-Type", "text/html");
  res.write(`<html>
      <head><title>404-Error</title></head>
      <body>
        <h1>404 not found</h1>
        <a href="/">Go to Home</a>
      </body>
    </html>`);
  return res.end();
};

exports["RequestHandler"] = RequestHandler;
