require("dotenv").config();
const express = require("express");
const cors = require("cors");
const mysql = require("mysql2");

const app = express();
app.use(cors());
app.use(express.json());

// MySQL connection
const db = mysql.createConnection({
  host: process.env.DB_HOST,
  user: process.env.DB_USER,
  password: process.env.DB_PASS,
  database: process.env.DB_NAME,
});

db.connect(err => {
  if (err) {
    console.error(" MySQL connection failed:", err);
    return;
  }
  console.log(" Connected to MySQL");
});

// --- API Routes ---

app.get("/", (req, res) => {
  res.send("Products API is running! Use /api/products or /api/products/live");
});

// Get all live products
app.get("/api/products/live", (req, res) => {
  db.query(
    "SELECT product_id, product_name, product_desc FROM Products WHERE status='Published' AND is_deleted=FALSE",
    (err, results) => {
      if (err) return res.status(500).json({ error: err });
      res.json(results);
    }
  );
});

// Get all products (for CMS)
app.get("/api/products", (req, res) => {
  db.query(
    "SELECT * FROM Products WHERE is_deleted=FALSE",
    (err, results) => {
      if (err) return res.status(500).json({ error: err });
      res.json(results);
    }
  );
});

// Add a new product
app.post("/api/products", (req, res) => {
  const { product_name, product_desc, created_by, status } = req.body;
  db.query(
    "INSERT INTO Products (product_name, product_desc, created_by, status) VALUES (?, ?, ?, ?)",
    [product_name, product_desc, created_by, status || "Draft"],
    (err, result) => {
      if (err) return res.status(500).json({ error: err });
      res.json({ message: "Product added", product_id: result.insertId });
    }
  );
});

// Update product
app.put("/api/products/:id", (req, res) => {
  const { id } = req.params;
  const { product_name, product_desc, status, updated_by } = req.body;

  db.query(
    "UPDATE Products SET product_name=?, product_desc=?, status=?, updated_by=? WHERE product_id=?",
    [product_name, product_desc, status, updated_by, id],
    (err) => {
      if (err) return res.status(500).json({ error: err });
      res.json({ message: "Product updated" });
    }
  );
});

// Soft delete product
app.delete("/api/products/:id", (req, res) => {
  const { id } = req.params;
  const { updated_by } = req.body;

  db.query(
    "UPDATE Products SET is_deleted=TRUE, updated_by=? WHERE product_id=?",
    [updated_by, id],
    (err) => {
      if (err) return res.status(500).json({ error: err });
      res.json({ message: "Product deleted (soft)" });
    }
  );
});

// Start server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`));
