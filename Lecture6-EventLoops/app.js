const http = require("http");
const { RequestHandler } = require("../Lecture5-Test1/Homepage");
const Server = http.createServer(RequestHandler);

const port = 3000;
Server.listen(port, () => {
  console.log(`Server running at http://localhost:${port}`);
});
