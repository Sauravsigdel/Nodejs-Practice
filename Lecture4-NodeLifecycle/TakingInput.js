const http = require("http");
const fs = require("fs");

const server = http.createServer((req, res) => {
  console.log(req.url, req.method, req.headers);

  if (req.url === "/") {
    res.setHeader("Content-Type", "text/html");
    res.write(`<html>
    <head><title>My First Page</title></head>
    <body><h1>Hello from my Node.js Server!</h1></body>
    </html>`);
    return res.end();
  } else if (req.url === "/about") {
    res.setHeader("Content-Type", "text/html");
    res.write(`<html>
    <head><title>About page</title></head>
    <body><h1>Welcome to the about page</h1>
    <form method="POST" action="/submit-form">
     Name: <input type="text" name="username" placeholder="Enter your name" required /><br/>
      <label for="gender">Gender:</label>
      <select name="gender" id="gender">
        <option id="male" value="male">Male</option>
        <option id="female" value="female">Female</option>
        <option id="other" value="other">Other</option>
      </select><br/></br>
      <button type="submit" value="Submit">Submit</button>
    </form>
    </body>
    </html>`);
    return res.end();
  } else if (req.url === "/node") {
    res.statusCode = 404;
    return res.end("Page Not Found");
  }
  else if (req.url.toLowerCase() === "/submit-form" && req.method === "POST") {
    fs.writeFileSync('formdata.txt', `Form submitted by user`);
    res.statusCode = 302;
    res.setHeader('Location', '/');
    return res.end();
  }

  res.setHeader("Content-Type", "text/html");
  res.write(`<html>
    <head><title>My First Page</title></head>
    <body><h1>Hello from my Node.js Server!</h1></body>
    </html>`);
  res.end();

  // res.end() signals that all of the response headers and body have been sent
});

const PORT = 2500;
server.listen(PORT, () => {
  console.log(`Server is listening on port: http://localhost:${PORT}`);
});

//The request object (req) contains information about the incoming request, such as the URL, method, and headers.
//The response object (res) is used to send a response back to the client.
//The server checks the URL of the incoming request and responds accordingly.
//If the URL is "/", it responds with a simple HTML page.
//If the URL is "/about", it responds with an about page.
//If the URL is "/node", it responds with a 404 status code and a "Page Not Found" message.
//For any other URL, it responds with the same HTML page as the home page.
