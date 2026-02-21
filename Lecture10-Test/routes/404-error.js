const path = require("path");
const express = require("express");
const errorRoute = express.Router();
const rootDir = require("../utils/path");

errorRoute.use((req, res) => {
  res.status(404);
  res.sendFile(path.join(rootDir, "views", "404.html"));
});

module.exports = errorRoute;
