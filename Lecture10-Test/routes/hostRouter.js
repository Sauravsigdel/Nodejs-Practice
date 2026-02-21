const path = require("path");
const express = require("express");
const hostRouter = express.Router();
const rootDir = require("../utils/path");

hostRouter.get("/home", (req, res, next) => {
  res.sendFile(path.join(rootDir, "views", "home.html"));
});

hostRouter.post("/home", (req, res, next) => {
  res.sendFile(path.join(rootDir, "views", "homeadded.html"));
  console.log(req.body);
});

module.exports = hostRouter;
