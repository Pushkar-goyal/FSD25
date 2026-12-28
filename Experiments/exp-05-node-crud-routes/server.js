// Experiment 5: GET, POST, PUT, DELETE routes in pure Node.js (http module)
const http = require("http");

const PORT = process.env.PORT || 3001;

let items = [
  { id: 1, name: "Notebook", price: 60 },
  { id: 2, name: "Pen Set", price: 120 },
];
let nextId = 3;

function sendJson(res, statusCode, data) {
  res.writeHead(statusCode, { "Content-Type": "application/json; charset=utf-8" });
  res.end(JSON.stringify(data));
}

function readJsonBody(req) {
  return new Promise((resolve, reject) => {
    let raw = "";
    req.on("data", (chunk) => {
      raw += chunk;
      if (raw.length > 1e6) {
        reject(new Error("Payload too large"));
        req.destroy();
      }
    });
    req.on("end", () => {
      if (!raw) return resolve({});
      try {
        resolve(JSON.parse(raw));
      } catch {
        reject(new Error("Invalid JSON body"));
      }
    });
    req.on("error", reject);
  });
}

const server = http.createServer(async (req, res) => {
  const url = new URL(req.url, `http://${req.headers.host || "localhost"}`);
  const pathname = url.pathname;
  const method = req.method;

  try {
    if (method === "GET" && pathname === "/") {
      return sendJson(res, 200, {
        message: "Node.js CRUD HTTP server ready",
        routes: ["GET /items", "POST /items", "PUT /items/:id", "DELETE /items/:id"],
      });
    }

    if (method === "GET" && pathname === "/items") {
      return sendJson(res, 200, items);
    }

    const idMatch = pathname.match(/^\/items\/(\d+)$/);

    if (method === "GET" && idMatch) {
      const id = Number(idMatch[1]);
      const item = items.find((x) => x.id === id);
      return item
        ? sendJson(res, 200, item)
        : sendJson(res, 404, { error: "Item not found" });
    }

    if (method === "POST" && pathname === "/items") {
      const body = await readJsonBody(req);
      if (!body.name || typeof body.price !== "number") {
        return sendJson(res, 400, { error: "Provide string 'name' and numeric 'price'" });
      }
      const created = { id: nextId++, name: body.name, price: body.price };
      items.push(created);
      return sendJson(res, 201, created);
    }

    if (method === "PUT" && idMatch) {
      const id = Number(idMatch[1]);
      const index = items.findIndex((x) => x.id === id);
      if (index === -1) {
        return sendJson(res, 404, { error: "Item not found" });
      }
      const body = await readJsonBody(req);
      if (!body.name || typeof body.price !== "number") {
        return sendJson(res, 400, { error: "Provide string 'name' and numeric 'price'" });
      }
      items[index] = { id, name: body.name, price: body.price };
      return sendJson(res, 200, items[index]);
    }

    if (method === "DELETE" && idMatch) {
      const id = Number(idMatch[1]);
      const index = items.findIndex((x) => x.id === id);
      if (index === -1) {
        return sendJson(res, 404, { error: "Item not found" });
      }
      const [removed] = items.splice(index, 1);
      return sendJson(res, 200, { message: "Item deleted", item: removed });
    }

    return sendJson(res, 404, { error: `Route not found: ${method} ${pathname}` });
  } catch (err) {
    return sendJson(res, 400, { error: err.message });
  }
});

server.listen(PORT, () => {
  console.log(`Node.js CRUD routes server running at http://localhost:${PORT}`);
});
