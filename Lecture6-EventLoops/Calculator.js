const calculateRequestHandler = (req,res) =>{
   res.setHeader("Content-Type", "text/html");
   res.write(`
    <html>
      <head><title>Calculator</title></head>
      <body>
        <h1>Calculator</h1>
        <fieldset>
        <form method="POST" action="/calculate-result">
        <input type="number" id="num1" placeholder="First Number" name="num1"/></br>
        <input type="number" id="num2" placeholder="Second Number" name="num2"/></br>
        <button type="submit">Calculate Sum</button>
        </form>
        </fieldset>
      </body>
    </html>`);
   return res.end();
}

exports["calculateRequestHandler"] = calculateRequestHandler;