//External modules
const express = require("express");

//Local modules
const userRouter = require("./routes/userRouter");
const hostRouter = require("./routes/hostRouter");
const errorRoute = require("./routes/404-error");

const app = express();
const rootDir = require("./utils/path");
const path = require("path");

app.use(express.urlencoded({ extended: true }));
app.use(userRouter);
app.use("/host", hostRouter);
app.use(express.static(path.join(rootDir, "public")));
app.use(errorRoute);

const PORT = 3000;
app.listen(PORT, () => {
  console.log(`Server running in http://localhost:${PORT}`);
});
