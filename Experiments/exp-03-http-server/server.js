// Experiment 3: Basic HTTP server using http.createServer()
const http = require("http");

const PORT = process.env.PORT || 3000;

const server = http.createServer((req, res) => {
  res.writeHead(200, {
    "Content-Type": "text/plain; charset=utf-8",
    "X-Powered-By": "Node.js",
    "X-Course-Code": "25VA351",
  });
  res.end("Hello World");
});

server.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
