
const express = require("express");
const path = require("path");

const app = express();
const PORT = process.env.PORT || 3000;

// Serve CSS
app.get("/style.css", (req, res) => {
    res.sendFile(path.join(__dirname, "style.css"));
});
app.get("/photo1.jpg.jpeg", (req, res) => {
    res.sendFile(path.join(__dirname, "photo1.jpg.jpeg"));
});

// Serve JavaScript
app.get("/script.js", (req, res) => {
    res.sendFile(path.join(__dirname, "script.js"));
});

// Homepage
app.get("/", (req, res) => {
    res.sendFile(path.join(__dirname, "home.html"));
});

// Every other URL gets our custom 404 page
app.use((req, res) => {
    res.status(404).sendFile(path.join(__dirname, "index.html"));
});

// Start server
app.listen(PORT, () => {
    console.log(`Station 40.4 is running at http://localhost:${PORT}`);
});
