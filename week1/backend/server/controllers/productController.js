const db = require("../db");

// GET ALL PRODUCTS
exports.getAllProducts = (req, res) => {
  const sql = "SELECT * FROM products";

  db.query(sql, (err, results) => {
    if (err) return res.status(500).json({ error: err });

    res.json(results);
  });
};

// GET BY ID
exports.getProductById = (req, res) => {
  const sql = "SELECT * FROM products WHERE id = ?";
  const id = req.params.id;

  db.query(sql, [id], (err, results) => {
    if (err) return res.status(500).json({ error: err });

    if (results.length === 0) {
      return res.status(404).json({ message: "Product not found" });
    }

    res.json(results[0]);
  });
};

// CREATE PRODUCT
exports.createProduct = (req, res) => {
  const { name, description, price, stock_quantity, category_id } = req.body;

  if (!name || !price) {
    return res.status(400).json({ message: "Name and price required" });
  }

  const sql =
    "INSERT INTO products (name, description, price, stock_quantity, category_id) VALUES (?, ?, ?, ?, ?)";

  db.query(
    sql,
    [name, description, price, stock_quantity, category_id],
    (err, result) => {
      if (err) return res.status(500).json({ error: err });

      res.status(201).json({
        message: "Product created",
        id: result.insertId,
      });
    }
  );
};

// UPDATE PRODUCT
exports.updateProduct = (req, res) => {
  const { name, price } = req.body;
  const id = req.params.id;

  const sql = "UPDATE products SET name = ?, price = ? WHERE id = ?";

  db.query(sql, [name, price, id], (err, result) => {
    if (err) return res.status(500).json({ error: err });

    if (result.affectedRows === 0) {
      return res.status(404).json({ message: "Product not found" });
    }

    res.json({ message: "Product updated" });
  });
};

// DELETE PRODUCT
exports.deleteProduct = (req, res) => {
  const id = req.params.id;

  const sql = "DELETE FROM products WHERE id = ?";

  db.query(sql, [id], (err, result) => {
    if (err) return res.status(500).json({ error: err });

    if (result.affectedRows === 0) {
      return res.status(404).json({ message: "Product not found" });
    }

    res.json({ message: "Product deleted" });
  });
};