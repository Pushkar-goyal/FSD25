// Experiment 6: Express.js server serving separate HTML files using fs module
const express = require("express");
const fs = require("fs");
const path = require("path");

const app = express();
const PORT = process.env.PORT || 3002;
const pagesDir = path.join(__dirname, "pages");

function serveHtml(res, fileName, statusCode = 200) {
  const filePath = path.join(pagesDir, fileName);
  fs.readFile(filePath, "utf8", (err, html) => {
    if (err) {
      return res.status(500).type("text/plain").send("Error loading page");
    }
    res.status(statusCode).type("text/html; charset=utf-8").send(html);
  });
}

app.get("/", (req, res) => serveHtml(res, "home.html"));
app.get("/about", (req, res) => serveHtml(res, "about.html"));
app.get("/contact", (req, res) => serveHtml(res, "contact.html"));

app.use((req, res) => serveHtml(res, "404.html", 404));

app.listen(PORT, () => {
  console.log(`Express HTML server running at http://localhost:${PORT}`);
});
