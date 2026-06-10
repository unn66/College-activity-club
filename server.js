const http = require("http");
const mysql = require("mysql2");
const bcrypt = require("bcrypt");

// ================= MYSQL =================
const db = mysql.createConnection({
  host: "localhost",
  user: "root",
  password: "subhadra200621$",
  database: "college_club",
  port: 3307
});

db.connect(err => {
  if (err) {
    console.log("❌ DB ERROR:", err);
  } else {
    console.log("✅ MySQL Connected");
  }
});

// ================= HELPER =================
function getBody(req, callback) {
  let body = "";

  req.on("data", chunk => body += chunk);

  req.on("end", () => {
    try {
      const data = JSON.parse(body);
      callback(null, data);
    } catch (err) {
      callback(err, null);
    }
  });
}

// ================= SERVER =================
const server = http.createServer((req, res) => {

  // ✅ CORS
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type");
  res.setHeader("Access-Control-Allow-Methods", "GET, POST, OPTIONS");

  if (req.method === "OPTIONS") {
    res.writeHead(200);
    return res.end();
  }

  res.setHeader("Content-Type", "application/json");

  console.log(req.method, req.url);

  // ================= HOME =================
  if (req.url === "/" && req.method === "GET") {
    return res.end(JSON.stringify({ message: "API Running 🚀" }));
  }

  // ================= SIGNUP =================
  if (req.url === "/signup" && req.method === "POST") {

    getBody(req, async (err, data) => {
      if (err || !data) {
        res.statusCode = 400;
        return res.end(JSON.stringify({ error: "Invalid JSON" }));
      }

      const { username, email, mobile, password } = data;

      if (!username || !email || !mobile || !password) {
        res.statusCode = 400;
        return res.end(JSON.stringify({ error: "All fields required" }));
      }

      // 🔥 CHECK DUPLICATE
      db.query(
        "SELECT * FROM users WHERE username = ? OR email = ?",
        [username, email],
        async (err, results) => {

          if (err) {
            res.statusCode = 500;
            return res.end(JSON.stringify({ error: err.message }));
          }

          if (results.length > 0) {
            res.statusCode = 409;

            if (results.some(u => u.username === username)) {
              return res.end(JSON.stringify({ error: "Username already exists" }));
            }

            if (results.some(u => u.email === email)) {
              return res.end(JSON.stringify({ error: "Email already registered" }));
            }
          }

          // 🔐 HASH PASSWORD
          const hashedPassword = await bcrypt.hash(password, 10);

          db.query(
            `INSERT INTO users (username, email, mobile, password, role, is_verified)
             VALUES (?, ?, ?, ?, 'student', 1)`,
            [username, email, mobile, hashedPassword],
            (err, result) => {

              if (err) {
                res.statusCode = 500;
                return res.end(JSON.stringify({ error: err.message }));
              }

              res.statusCode = 201;
              res.end(JSON.stringify({
                message: "Signup successful ✅",
                userId: result.insertId
              }));
            }
          );
        }
      );
    });

    return;
  }

  // ================= LOGIN =================
  if (req.url === "/login" && req.method === "POST") {

    getBody(req, async (err, data) => {
      if (err || !data) {
        res.statusCode = 400;
        return res.end(JSON.stringify({ error: "Invalid JSON" }));
      }

      const { username, password } = data;

      if (!username || !password) {
        res.statusCode = 400;
        return res.end(JSON.stringify({ error: "Username & password required" }));
      }

      db.query(
        "SELECT * FROM users WHERE username = ?",
        [username],
        async (err, results) => {

          if (err) {
            res.statusCode = 500;
            return res.end(JSON.stringify({ error: err.message }));
          }

          if (results.length === 0) {
            res.statusCode = 404;
            return res.end(JSON.stringify({ error: "No account found with that username" }));
          }

          const user = results[0];

          const match = await bcrypt.compare(password, user.password);

          if (!match) {
            res.statusCode = 401;
            return res.end(JSON.stringify({ error: "Incorrect password" }));
          }

          res.statusCode = 200;
          res.end(JSON.stringify({
            message: "Login successful ✅",
            user: {
              id: user.id,
              username: user.username,
              role: user.role
            }
          }));
        }
      );
    });

    return;
  }

  // ================= GET USERS =================
  if (req.url === "/users" && req.method === "GET") {

    db.query(
      "SELECT id, username, email, mobile, role FROM users",
      (err, results) => {

        if (err) {
          res.statusCode = 500;
          return res.end(JSON.stringify({ error: err.message }));
        }

        res.statusCode = 200;
        res.end(JSON.stringify(results));
      }
    );

    return;
  }

  // ================= NOT FOUND =================
  res.statusCode = 404;
  res.end(JSON.stringify({ error: "Route not found" }));
});

// ================= START =================

// ⚠️ Change port if busy
const PORT = 3000;

server.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
});