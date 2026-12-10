const http = require("http");
const fs = require("fs");
const path = require("path");

const PORT = process.env.PORT || 3000;

// Explicit static file paths so Vercel bundles them with server.js
const routes = {
  "/": { file: path.join(__dirname, "index.html"), type: "text/html" },
  "/index.html": { file: path.join(__dirname, "index.html"), type: "text/html" },
  "/style.css": { file: path.join(__dirname, "style.css"), type: "text/css" },
  "/script.js": { file: path.join(__dirname, "script.js"), type: "application/javascript" },
};

const server = http.createServer((req, res) => {
  const cleanUrl = (req.url || "/").split("?")[0];
  const route = routes[cleanUrl];

  if (!route) {
    res.writeHead(404, { "Content-Type": "text/plain" });
    res.end("Not Found");
    return;
  }

  fs.readFile(route.file, (err, content) => {
    if (err) {
      res.writeHead(500, { "Content-Type": "text/plain" });
      res.end("Server Error");
      return;
    }

    res.writeHead(200, {
      "Content-Type": route.type,
      "Cache-Control": "no-store",
    });
    res.end(content);
  });
});

server.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
