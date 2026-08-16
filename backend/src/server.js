const express = require("express");
const cors = require("cors");
const mysql = require("mysql2");
require("dotenv").config();

const app = express();
const PORT = 5000;


app.use(
  cors({
origin: ["http://localhost:5173", "http://127.0.0.1:5173"],
  })
);

app.use(express.json());


const db = mysql.createConnection({
  
  host: process.env.DB_HOST || "localhost",

  user: process.env.DB_USER || "root",
  
  password: process.env.DB_PASSWORD || "",
  
  database: process.env.DB_NAME || "todo_app",
  
  port: Number(process.env.DB_PORT || 3306),
});

db.connect((error) => {
  if (error) {
  console.log("MySQL connection failed:", error.message);
  return;
  }

  console.log("MySQL connected successfully!");
});


app.get("/", (req, res) => {
  res.send("Hello from Todo Backend!");
});


app.get("/api/todos", (req, res) => {
  const sql = "SELECT * FROM todos ORDER BY id DESC";

  db.query(sql, (error, result) => {
    if (error) {
    return res.status(500).json({ message: error.message });
    }

  res.json(result);
  });
});


app.post("/api/todos", (req, res) => {
  const text = req.body.text?.trim();

  if (!text) {
    return res.status(400).json({ message: "Task text is required." });
  }

  const sql = "INSERT INTO todos (text, completed) VALUES (?, false)";

  db.query(sql, [text], (error, result) => {
    if (error) {
    return res.status(500).json({ message: error.message });
    }

    db.query("SELECT * FROM todos WHERE id = ?", [result.insertId], (error, rows) => {
      if (error) {
      return res.status(500).json({ message: error.message });
      }

      res.status(201).json(rows[0]);
    });
  });
});


app.patch("/api/todos/:id", (req, res) => {
  const id = Number(req.params.id);
  const completed = req.body.completed;

  const sql = "UPDATE todos SET completed = ? WHERE id = ?";

  db.query(sql, [completed, id], (error, result) => {
    if (error) {
    return res.status(500).json({ message: error.message });
    }

    if (result.affectedRows === 0) {
    return res.status(404).json({ message: "Todo not found." });
    }

    db.query("SELECT * FROM todos WHERE id = ?", [id], (error, rows) => {
      if (error) {
      return res.status(500).json({ message: error.message });
      }

      res.json(rows[0]);
    });
  });
});


app.delete("/api/todos/:id", (req, res) => {
  const id = Number(req.params.id);

  db.query("DELETE FROM todos WHERE id = ?", [id], (error, result) => {
    if (error) {
    return res.status(500).json({ message: error.message });
    }

    if (result.affectedRows === 0) {
    return res.status(404).json({ message: "Todo not found." });
    }

    res.json({ message: "Todo deleted successfully." });
  });
});

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
