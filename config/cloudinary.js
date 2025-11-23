// config/cloudinary.js
const cloudinary = require("cloudinary").v2;
const { CloudinaryStorage } = require("multer-storage-cloudinary");
const multer = require("multer");

cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_KEY,
  api_secret: process.env.CLOUDINARY_SECRET,
});

// Storage for multer -> Cloudinary
const storage = new CloudinaryStorage({
  cloudinary,
  params: {
    folder: "BlogApp", // folder in Cloudinary
    allowed_formats: ["jpeg", "jpg", "png"],
    transformation: [{ width: 1200, crop: "limit" }],
  },
});

// multer upload middleware
const upload = multer({ storage });

module.exports = {
  cloudinary,
  storage,
  upload,
};
