const http = require("http");
const RequestHandler = require("./Streams");

const server = http.createServer(RequestHandler);

const port = 3000;
server.listen(port, () => {
  console.log(`Server running at http://localhost:${port}`);
});
 