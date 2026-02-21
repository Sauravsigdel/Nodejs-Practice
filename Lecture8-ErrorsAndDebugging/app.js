const http = require("http");
const logical = require("./logicalerror");

const Server = http.createServer((req, res) => {
  console.log(req.url, req.method);
  logical();
});

const port = 3002;
Server.listen(port, () => {
  console.log(`Server running at http://localhost:${port}`);
});
