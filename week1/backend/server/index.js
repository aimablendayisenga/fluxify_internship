const express = require("express");
const morgan = require("morgan");
require("dotenv").config();

const db = require("./db");
const productRoutes = require("./routes/productRoutes");

const app = express();

// Middleware
app.use(express.json());
app.use(morgan("dev"));

// Test route
app.use("/products", productRoutes);

app.get("/", (req, res) => {
  res.json({ message: "Backend API is working 🚀" });
});

// Start server
const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
});
// GET all products
app.get("/products", (req, res) => {
  const sql = "SELECT * FROM products";

  db.query(sql, (err, results) => {
    if (err) return res.status(500).json(err);

    res.json(results);
  });
});
// GET product by ID
app.get("/products/:id", (req, res) => {
  const sql = "SELECT * FROM products WHERE id = ?";
  const id = req.params.id;

  db.query(sql, [id], (err, results) => {
    if (err) return res.status(500).json(err);

    if (results.length === 0) {
      return res.status(404).json({ message: "Product not found" });
    }

    res.json(results[0]);
  });
});
// CREATE product
app.post("/products", (req, res) => {
  const { name, description, price, stock_quantity, category_id } = req.body;

  if (!name || !price) {
    return res.status(400).json({
      message: "Name and price are required"
    });
  }

  const sql =
    "INSERT INTO products (name, description, price, stock_quantity, category_id) VALUES (?, ?, ?, ?, ?)";

  db.query(
    sql,
    [name, description, price, stock_quantity, category_id],
    (err, result) => {
      if (err) return res.status(500).json(err);

      res.status(201).json({
        message: "Product created successfully",
        id: result.insertId
      });
    }
  );
});
// UPDATE product
app.put("/products/:id", (req, res) => {
  const { name, price } = req.body;
  const id = req.params.id;

  const sql = "UPDATE products SET name = ?, price = ? WHERE id = ?";

  db.query(sql, [name, price, id], (err, result) => {
    if (err) return res.status(500).json(err);

    if (result.affectedRows === 0) {
      return res.status(404).json({ message: "Product not found" });
    }

    res.json({ message: "Product updated successfully" });
  });
});
// DELETE product
app.delete("/products/:id", (req, res) => {
  const id = req.params.id;

  const sql = "DELETE FROM products WHERE id = ?";

  db.query(sql, [id], (err, result) => {
    if (err) return res.status(500).json(err);

    if (result.affectedRows === 0) {
      return res.status(404).json({ message: "Product not found" });
    }

    res.json({ message: "Product deleted successfully" });
  });
});