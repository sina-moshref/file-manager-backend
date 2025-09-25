// server.js
import express from "express";
import cors from "cors";
import axios from "axios";

const app = express();
app.use(cors());
app.use(express.json());

// مسیر دریافت اطلاعات پوشه

// In your existing /api/folder endpoint
app.post("/api/folder", async (req, res) => {
  const { absolutePath, folderName } = req.body; // You might not need 'files' now

  console.log("📍 Received absolute path from frontend:", absolutePath);

  try {
    // Forward the ABSOLUTE PATH to the Manager
    const response = await axios.post(
      "http://manager:8000/receive-folder-path",
      {
        absolutePath: absolutePath,
        folderName: folderName, // Still send the folder name for convenience
      }
    );

    res.json({
      message: "Folder path sent to manager for processing.",
      data: response.data,
    });
  } catch (error) {
    console.error("❌ Error forwarding to manager:", error.message);
    res.status(500).json({ error: "Failed to process folder path." });
  }
});

// Add this to your server.js
app.get("/api/folders", async (req, res) => {
  try {
    // Forward the request to the Manager
    const response = await axios.get("http://manager:8000/get-folders");
    res.json(response.data);
  } catch (error) {
    console.error("❌ Error fetching folders:", error.message);
    res.status(500).json({ error: "Failed to fetch folders data." });
  }
});

app.delete("/api/clear-db", async (req, res) => {
  try {
    // Forward the request to the Manager
    const response = await axios.delete("http://manager:8000/clear-db");
    res.json(response.data);
  } catch (error) {
    console.error("❌ Error clearing database:", error.message);
    res.status(500).json({ error: "Failed to clear database." });
  }
});

app.get("/", (req, res) => {
  res.send("Backend is running ✅");
});

app.use("/.well-known", (req, res) => {
  res.status(204).end();
});

const PORT = 5000;
app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
});
