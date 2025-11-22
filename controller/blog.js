const Blog = require("../models/Blog");
const { cloudinary } = require("../config/cloudinary");

// Show all blogs
module.exports.index = async (req, res) => {
  try {
    const blogs = await Blog.find({}).populate("author");
    res.render("blog/home", { blogs });
  } catch (err) {
    console.error("Index error:", err);
    res.status(500).send(err.message || "Error loading blogs");
  }
};

// Show single blog
module.exports.showBlog = async (req, res) => {
  try {
    const { id } = req.params;
    const blog = await Blog.findById(id).populate("author");

    if (!blog) {
      return res.redirect("/blogs");
    }

    res.render("blog/show", { blog });
  } catch (err) {
    console.error("Show error:", err);
    res.status(500).send(err.message || "Error loading blog");
  }
};

// Show form to create new blog
module.exports.newForm = (req, res) => {
  res.render("blog/new");
};

// Create new blog (with optional Cloudinary image)
module.exports.createBlog = async (req, res) => {
  try {
    const { title, content } = req.body;

    const blog = new Blog({
      title,
      content,
      author: req.session.userId,
    });

    if (req.file) {
      blog.image = req.file.path;           // Cloudinary URL
      blog.imageFilename = req.file.filename; // Cloudinary public_id
    }

    await blog.save();
    res.redirect("/blogs");
  } catch (err) {
    console.error("Create error:", err);
    res.status(500).send(err.message || "Error creating blog");
  }
};

// Show edit form
module.exports.editForm = async (req, res) => {
  try {
    const { id } = req.params;
    const blog = await Blog.findById(id);

    if (!blog) {
      return res.redirect("/blogs");
    }

    res.render("blog/edit", { blog });
  } catch (err) {
    console.error("Edit form error:", err);
    res.status(500).send(err.message || "Error loading edit form");
  }
};

// Update blog (with optional new image)
module.exports.updateBlog = async (req, res) => {
  try {
    const { id } = req.params;
    const { title, content } = req.body;

    const blog = await Blog.findById(id);

    if (!blog) {
      return res.redirect("/blogs");
    }

    blog.title = title;
    blog.content = content;

    if (req.file) {
      // delete old cloudinary image if present
      if (blog.imageFilename) {
        await cloudinary.uploader.destroy(blog.imageFilename);
      }

      blog.image = req.file.path;
      blog.imageFilename = req.file.filename;
    }

    await blog.save();
    res.redirect(`/blogs/${id}`);
  } catch (err) {
    console.error("Update error:", err);
    res.status(500).send(err.message || "Error updating blog");
  }
};

// Delete blog + image
module.exports.deleteBlog = async (req, res) => {
  try {
    const { id } = req.params;

    const blog = await Blog.findById(id);

    if (blog) {
      if (blog.imageFilename) {
        await cloudinary.uploader.destroy(blog.imageFilename);
      }
      await Blog.findByIdAndDelete(id);
    }

    res.redirect("/blogs");
  } catch (err) {
    console.error("Delete error:", err);
    res.status(500).send(err.message || "Error deleting blog");
  }
};
