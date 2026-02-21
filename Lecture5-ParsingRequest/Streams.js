const { error } = require("console");
const fs = require("fs");

const RequestHandler = (req, res) => {
  console.log(req.method);

  if (req.url === "/" && req.method === "GET") {
    res.setHeader("Content-Type", "text/html");
    res.write(`
      <html>
        <head><title>My First Page</title></head>
        <body>
          <h1>Hello from my Node.js Server!</h1>
          <form method="POST" action="/submit-form">
            <!-- Basic Information -->
            Name:
            <input type="text" name="username" required /><br/><br/>

            Email:
            <input type="email" name="email" required /><br/><br/>

            Phone:
            <input type="tel" name="phone" pattern="[0-9]{10}" placeholder="10-digit number" /><br/><br/>

            Age:
            <input type="number" name="age" min="1" max="120" /><br/><br/>

            Gender:
            <select name="gender" required>
              <option value="">Select</option>
              <option value="male">Male</option>
              <option value="female">Female</option>
              <option value="other">Other</option>
            </select><br/><br/>

            <!-- Address -->
            Address:<br/>
            <textarea name="address" rows="3" cols="30"></textarea><br/><br/>

            <!-- Preferences -->
            Hobbies:<br/>
            <input type="checkbox" name="hobbies" value="sports" /> Sports
            <input type="checkbox" name="hobbies" value="music" /> Music
            <input type="checkbox" name="hobbies" value="reading" /> Reading<br/><br/>

            <!-- Account Info -->
            Password:
            <input type="password" name="password" required /><br/><br/>

            <button type="submit">Submit</button>
          </form>

        </body>
      </html>
    `);
    return res.end();
  }

  if (req.url === "/submit-form" && req.method === "POST") {
    const body = [];

    req.on("data", (chunk) => {
      console.log(chunk);
      body.push(chunk);
    });

    req.on("end", () => {
      const parsedBody = Buffer.concat(body).toString();
      console.log(parsedBody);
      const param = new URLSearchParams(parsedBody);
      // const bodyObject = {};
      // for (const [key, value] of param.entries()) {
      //   bodyObject[key] = value;
      // }
      const bodyObject = Object.fromEntries(param);
      console.log(bodyObject);
      fs.writeFile("Userdetails.txt", JSON.stringify(bodyObject),(error) => {
        if (error) {
          console.error("Error writing to file", error);
        }
        else {
          console.log("File written successfully");
        }
      });

      res.statusCode = 302;
      res.setHeader("Location", "/");
      res.end();
    });
  }
};

module.exports = RequestHandler;
