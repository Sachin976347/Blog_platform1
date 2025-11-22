const express = require("express");
const router = express.Router();
const userController = require("../controller/user");

// signup
router.get("/signup", userController.renderSignup);
router.post("/signup", userController.signup);

// login
router.get("/login", userController.renderLogin);
router.post("/login", userController.login);

// logout
router.get("/logout", userController.logout);

module.exports = router;
