const express = require("express");

const app = express();

app.use((req, res, next) => {
  console.log(req.method, req.url);
  // res.send("Hello from Express server!");
  res.send(`<html><body><h1>Hello from Express server!</h1></body></html>`);
});

const port = 3002;
app.listen(port, () => {
  console.log(`Server running at http://localhost:${port}`);
});
