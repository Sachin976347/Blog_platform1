// Load environment variables in development
if (process.env.NODE_ENV !== "production") {
  require("dotenv").config();
}

// importing packages
const express = require("express");
const app = express();
const path = require("path");
const methodOverride = require("method-override");
const engine = require("ejs-mate");
const mongoose = require("mongoose");
const session = require("express-session");

// routes
const blogRoutes = require("./routes/blog");
const userRoutes = require("./routes/user");

// MongoDB connection
const dbUrl = process.env.MONGO_URL || "mongodb://127.0.0.1:27017/BLOGAPP";

mongoose
 mongoose
  .connect(dbUrl)
  .then(() => {
    console.log("✅ DB Connected");
    console.log("DB URL:", dbUrl);
    console.log("Using DB:", mongoose.connection.name);
    console.log("Host:", mongoose.connection.host);
  })
  .catch(err => console.error("❌ DB Connection Error:", err));

// EJS-Mate
app.engine("ejs", engine);
app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

// middlewares
app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use(methodOverride("_method"));
app.use(express.static(path.join(__dirname, "public")));

// session
const sessionConfig = {
  secret: process.env.SESSION_SECRET || "mySecretKey",
  resave: false,
  saveUninitialized: false,
};
app.use(session(sessionConfig));

// user available globally in all EJS views
app.use((req, res, next) => {
  res.locals.user = req.session.userId;
  next();
});

// routes
app.use("/blogs", blogRoutes);
app.use("/users", userRoutes);

// home
app.get("/", (req, res) => res.redirect("/blogs"));

// 404 handler (optional, for unknown routes)
app.use((req, res, next) => {
  res.status(404).send("Page not found");
});

// GLOBAL ERROR HANDLER
app.use((err, req, res, next) => {
  console.error("GLOBAL ERROR HANDLER:", err);
  res.status(500).send(err.message || "Something went wrong");
});

// server
const PORT = process.env.PORT || 8080;
app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));
