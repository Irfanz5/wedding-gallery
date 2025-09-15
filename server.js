const express = require("express");
const mongoose = require("mongoose");
const multer = require("multer");
const path = require("path");

const app = express();

// Middleware
app.use(express.static("uploads")); // serve uploaded images
app.set("view engine", "ejs");

// Database (MongoDB)
mongoose.connect("mongodb://127.0.0.1:27017/weddingGallery", {
  useNewUrlParser: true,
  useUnifiedTopology: true
});

// Schema
const ImageSchema = new mongoose.Schema({
  filename: String
});
const Image = mongoose.model("Image", ImageSchema);

// Storage settings for Multer
const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, "uploads/"),
  filename: (req, file, cb) => cb(null, Date.now() + path.extname(file.originalname))
});
const upload = multer({ storage });

// Routes
app.get("/", async (req, res) => {
  const images = await Image.find();
  res.render("index", { images });
});

app.post("/upload", upload.single("image"), async (req, res) => {
  const newImage = new Image({ filename: req.file.filename });
  await newImage.save();
  res.redirect("/");
});

// Start server
app.listen(3000, () => console.log("Server running on http://localhost:3000"));
