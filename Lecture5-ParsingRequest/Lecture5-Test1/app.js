const http = require("http");
const {RequestHandler} = require("./Homepage")
const Server = http.createServer(RequestHandler);

const port = 3000;
Server.listen(port, () => {
  console.log(`Server running at http://localhost:${port}`);
});