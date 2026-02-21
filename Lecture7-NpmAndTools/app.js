const http = require("http");

const Server = http.createServer((req, res) => {
  console.log(req.url, req.method);
  res.end("Hello from my server!");
});

const port = 3002;
Server.listen(port, () => {
  console.log(`Server running at http://localhost:${port}`);
});
