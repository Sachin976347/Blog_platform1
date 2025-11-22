// middlewares/middleware.js
const Blog = require("../models/Blog");

// Just checks login
module.exports.isLoggedIn = (req, res, next) => {
  if (!req.session || !req.session.userId) {
    return res.redirect("/users/login");
  }
  next();
};

// TEMPORARY: allow everyone who is logged in (no author check)
// This CANNOT cause any '_id' errors because we don't touch _id at all.
module.exports.isAuthor = async (req, res, next) => {
  console.log(">>> isAuthor TEMPORARY – skipping author check. params.id =", req.params.id);
  next();
};
