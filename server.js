
require("dotenv").config();

const express = require("express");
const cors = require("cors");
const multer = require("multer");
const path = require("path");
const fs = require("fs");
const { v4: uuidv4 } = require("uuid");

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json({ limit: "20mb" }));
app.use(express.urlencoded({ extended: true }));

const uploadDir = path.join(__dirname, "uploads");

if (!fs.existsSync(uploadDir)) {
  fs.mkdirSync(uploadDir, { recursive: true });
}

const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, uploadDir),
  filename: (req, file, cb) => {
    const ext = path.extname(file.originalname);
    cb(null, uuidv4() + ext);
  }
});

const upload = multer({
  storage,
  limits: { fileSize: 100 * 1024 * 1024 }
});

app.use(express.static(__dirname));
app.use("/uploads", express.static(uploadDir));

app.get("/api/status", (req, res) => {
  res.json({
    app: "KoredeAI",
    status: "online",
    version: "1.0.0",
    features: [
      "AI Image Generation",
      "Image Editing",
      "Video Creation",
      "Voice Generation",
      "Background Music"
    ]
  });
});

app.post("/api/upload", upload.array("files", 30), (req, res) => {
  res.json({
    success: true,
    message: "Files uploaded successfully",
    files: req.files.map(file => ({
      id: uuidv4(),
      name: file.originalname,
      url: `/uploads/${file.filename}`
    }))
  });
});

app.post("/api/generate-image", (req, res) => {
  res.status(501).json({
    success: false,
    message: "Connect an AI image generation provider to enable this feature."
  });
});

app.post("/api/edit-image", (req, res) => {
  res.status(501).json({
    success: false,
    message: "Connect an AI image editing provider to enable this feature."
  });
});

app.post("/api/generate-voice", (req, res) => {
  res.status(501).json({
    success: false,
    message: "Connect a text-to-speech provider to enable this feature."
  });
});

app.post("/api/generate-music", (req, res) => {
  res.status(501).json({
    success: false,
    message: "Connect a music generation provider to enable this feature."
  });
});

app.post("/api/create-video", (req, res) => {
  res.status(501).json({
    success: false,
    message: "Video processing engine is not connected yet."
  });
});

app.get("/api/health", (req, res) => {
  res.json({ success: true, message: "KoredeAI server is healthy." });
});

app.listen(PORT, () => {
  console.log(`KoredeAI running on port ${PORT}`);
});
