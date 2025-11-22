const express = require("express");
const router = express.Router();
const blogController = require("../controller/blog");
const { isLoggedIn, isAuthor } = require("../middlewares/middleware");
const { upload } = require("../config/cloudinary");

router.get("/", blogController.index);

router.get("/new", isLoggedIn, blogController.newForm);

router.post(
  "/",
  isLoggedIn,
  upload.single("image"),
  blogController.createBlog
);

router.get("/:id", blogController.showBlog);

router.get("/:id/edit", isLoggedIn, isAuthor, blogController.editForm);

router.put(
  "/:id",
  isLoggedIn,
  isAuthor,
  upload.single("image"),
  blogController.updateBlog
);

router.delete("/:id", isLoggedIn, isAuthor, blogController.deleteBlog);

module.exports = router;
