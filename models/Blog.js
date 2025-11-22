const mongoose = require("mongoose");

const blogSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true,
    trim: true,
  },

  content: {
    type: String,
    required: true,
  },

  // Just a simple image URL (Cloudinary secure_url or placeholder)
  image: {
    type: String,
    default: "https://via.placeholder.com/600x400",
  },

  // Cloudinary public_id (for delete)
  imageFilename: {
    type: String,
    default: "",
  },

  createdAt: {
    type: Date,
    default: Date.now,
  },

  author: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
  },
});

module.exports = mongoose.model("Blog", blogSchema);
