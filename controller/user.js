const User = require("../models/User");

module.exports.renderSignup = (req, res) => {
  res.render("users/signup");
};

module.exports.signup = async (req, res) => {
  const { username, password } = req.body;
  await User.create({ username, password });
  res.redirect("/users/login");
};

module.exports.renderLogin = (req, res) => {
  res.render("users/login");
};

module.exports.login = async (req, res) => {
  const { username, password } = req.body;

  const user = await User.findOne({ username });
  if (!user || !(await user.comparePassword(password))) {
    return res.send("Invalid username or password");
  }

  req.session.userId = user._id;
  res.redirect("/blogs");
};

module.exports.logout = (req, res) => {
  req.session.destroy();
  res.redirect("/users/login");
};
