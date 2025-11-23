// middlewares/middleware.js
const Blog = require("../models/Blog");

module.exports.isLoggedIn = (req, res, next) => {
  if (!req.session || !req.session.userId) {
    return res.redirect("/users/login");
  }
  next();
};

module.exports.isAuthor = async (req, res, next) => {
  try {
    const { id } = req.params;
    if (!req.session || !req.session.userId) {
      return res.redirect("/users/login");
    }
    const blog = await Blog.findById(id).select("author");
    if (!blog) return res.redirect("/blogs");

    // normalize to strings
    const blogAuthorId = blog.author ? String(blog.author) : null;
    const sessionUserId = String(req.session.userId);

    if (!blogAuthorId || blogAuthorId !== sessionUserId) {
      // not the owner -> deny
      return res.redirect(`/blogs/${id}`);
    }
    // allowed
    next();
  } catch (err) {
    console.error("isAuthor error:", err);
    return res.redirect("/blogs");
  }
};
