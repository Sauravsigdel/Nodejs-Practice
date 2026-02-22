// Core Module
const path = require("path");

// External Module
const express = require("express");
const hostRouter = express.Router();

// Local Module
const rootDir = require("../utils/pathUtil");

hostRouter.get("/add-home", (req, res, next) => {
  res.render("addHome", {
    pageTitle: "Add Home to airbnb",
    errorMessage: null,
    currentPage: "addHome",
  });
});

const registeredHomes = [];

hostRouter.post("/add-home", (req, res, next) => {
  const rating = Number(req.body.rating);
  const isValidRating = Number.isInteger(rating) && rating >= 0 && rating <= 10;
  if (!isValidRating) {
    return res.status(400).render("addHome", {
      pageTitle: "Add Home to airbnb",
      errorMessage: "Rating must be an integer between 0 and 10.",
      currentPage: "homeAdded",
    });
  }
  // console.log(
  //   "Home Registration successful for:",
  //   req.body,
  //   req.body.houseName,
  // );
  registeredHomes.push({
    houseName: req.body.houseName,
    rating: req.body.rating,
    price: req.body.price,
    location: req.body.location,
    photoUrl: req.body.photoUrl,
  });
  res.render("homeAdded", {
    pageTitle: "Home Added Successfully",
    currentPage: "Add Home",
  });
  console.log("Registered Homes:", registeredHomes);
});

exports.hostRouter = hostRouter;
exports.registeredHomes = registeredHomes;
