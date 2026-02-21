const sumRequestHandler = (req, res) => {
  console.log("In sum method  " + req.method);
  const body = [];
  req.on("data", (chunk)=> {
    body.push(chunk);
  });
  req.on("end", ()=>{
    const parsedBody = Buffer.concat(body).toString();
    const param = new URLSearchParams(parsedBody);
    const bodyObject = Object.fromEntries(param);
    console.log(bodyObject);

    const sum = parseInt(bodyObject.num1) + parseInt(bodyObject.num2);
    res.setHeader("Content-Type","text/html");
    res.write(`<html>
      <head><title>Result Page</title></head>
      <body>
        <h1>Sum is: ${sum}</h1>
        <a href="/calculator">Go back to Calculator</a>
      </body>
    </html>`);
    return res.end();
  });
}

exports["sumRequestHandler"] = sumRequestHandler;