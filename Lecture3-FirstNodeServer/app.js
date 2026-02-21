const http = require("http");

const server = http.createServer((req, res) => {
  console.log(req);
});

const PORT = 2500;
server.listen(PORT, () => {
  console.log(`Server is listening on port: http://localhost:${PORT}`);
});
