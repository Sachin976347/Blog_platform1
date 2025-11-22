const cloudinary = require("cloudinary").v2;
const { CloudinaryStorage } = require("multer-storage-cloudinary");
const multer = require("multer");

cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_KEY,
  api_secret: process.env.CLOUDINARY_SECRET,
});

console.log("Cloudinary loaded:", {
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  key: process.env.CLOUDINARY_KEY,
  secret: process.env.CLOUDINARY_SECRET ? "✔" : "❌ MISSING",
});

const storage = new CloudinaryStorage({
  cloudinary,
  params: {
    folder: "BLOGAPP_IMAGES",
  },
});

const upload = multer({ storage });

module.exports = { cloudinary, upload };
