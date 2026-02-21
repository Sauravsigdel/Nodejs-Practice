const http = require("http");

const server = http.createServer((req, res) => {
  console.log(req.method);

  if (req.url === "/") {
    res.setHeader("Content-Type", "text/html");
    res.write(`
      <html>
      <head><title>Myantra</title></head>
      <body>
      <nav>
      <a href="/home">Home</a> 
      <a href="/men">Men</a>
      <a href="/women">Women</a>
      <a href="/kids">Kids</a>
      <a href="/cart">Cart</a>
      </nav>
      <h1>Welcome to Myantra Store</h1>
      </body>
      </html>`);
    return res.end();
  } else if (req.url === "/home") {
    res.setHeader("Content-Type", "text/html");
    res.write(`
      <html>
      <head><title>Home Page</title></head>
      <body><h1>Welcome to Myantra Home Page</h1></body>
       <script>
          setTimeout(() => {
            window.location.href = "/";
          }, 2000);
        </script>
      </html>`);
    return res.end();
  } else if (req.url === "/men") {
    res.setHeader("Content-Type", "text/html");
    res.write(`
      <html>
      <head><title>Men Page</title></head>
      <body><h1>Welcome to Myantra Men Page</h1></body>
      <script>
          setTimeout(() => {
            window.location.href = "/";
          }, 2000);
        </script>
      </html>`);
    return res.end();
  } else if (req.url === "/women") {
    res.setHeader("Content-Type", "text/html");
    res.write(`
      <html>
      <head><title>Women Page</title></head>
      <body><h1>Welcome to Myantra Women Page</h1></body>
      <script>
          setTimeout(() => {
            window.location.href = "/";
          }, 2000);
        </script>
      </html>`);
    return res.end();
  } else if (req.url === "/kids") {
    res.setHeader("Content-Type", "text/html");
    res.write(`
      <html>
      <head><title>Kids Page</title></head>
      <body><h1>Welcome to Myantra Kids Page</h1></body>
      <script>
          setTimeout(() => {
            window.location.href = "/";
          }, 2000);
        </script>
      </html>`);
    return res.end();
  } else if (req.url === "/cart") {
    res.setHeader("Content-Type", "text/html");
    res.write(`
      <html>
      <head><title>Cart Page</title></head>
      <body><h1>Your Cart is Empty</h1></body>
      <script>
          setTimeout(() => {
            window.location.href = "/";
          }, 2000);
        </script>
      </html>`);
    return res.end();
  } else {
    res.statusCode = 404;
    return res.end("Page Not Found");
  }
});

const port = 3000;
server.listen(port, () => {
  console.log(`Server is Listening on port http://localhost:${port}`);
});
