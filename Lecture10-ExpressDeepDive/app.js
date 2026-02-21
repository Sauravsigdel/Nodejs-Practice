const express = require("express");
const bodyParser = require("body-parser");

const app = express();
const PORT = 3000;

// Simple logger to track incoming requests
app.use((req, res, next) => {
  console.log(`The server is working fine!`, req.method, req.url);
  next();
});

// Parse urlencoded form bodies
app.use(bodyParser.urlencoded({ extended: true }));

app.get("/", (req, res) => {
  res.send(
    `<form action="/login" method="POST">
      <input type="text" name="username" placeholder="Username" />
      <input type="password" name="password" placeholder="Password" />
      <button type="submit">Login</button>
    </form>`
  );
});

app.post("/login", (req, res) => {
  const { username, password } = req.body;
  res.send(`Username: ${username}, Password: ${password}`,
  console.log(req.body));
});

app.listen(PORT, () => {
  console.log(`Server running in http://localhost:${PORT}`);
});
