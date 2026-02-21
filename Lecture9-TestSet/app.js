const express = require("express");

const app = express();

app.use((req, res, next) => {
  console.log(req.url, req.method);
  // res.send(`<h1>First dummy middleware/h1>`);
  next();
});

app.get("/", (req, res, next) => {
  console.log("Handling / for GET", req.url, req.method);
  res.send(`<h1>second dummy middleware</h1>`);
});

app.get("/about", (req, res, next) => {
  console.log("Handling /about for GET", req.url, req.method);
  res.send(`<h1>This is about page</h1>`);
});

app.get("/contact-us", (req, res, next) => {
  console.log("Handling /contact-us for GET", req.url, req.method);
  res.send(`<h1>This is contact us page</h1>
    
    <form action="/contact-us" method="POST">
      <input type="text" name="name" placeholder="Enter your name"/>
      <input type="email" name="email" placeholder="Enter your email"/>
      <button type="submit">Submit</button>
    </form>
  `);
});

app.post("/contact-us", (req, res, next) => {
  console.log("Handling /contact-us for POST", req.url, req.method);
  res.send(`<h1>Form submitted successfully!</h1>`);
});

const port = 3002;
app.listen(port, () => {
  console.log(`Server running at http://localhost:${port}`);
});
