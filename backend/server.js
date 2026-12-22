const express = require("express");
const cors = require("cors");
const db = require("./db");

const app = express();
app.use(cors());
app.use(express.json());

// ---------- CRUD de vendas ----------

app.get("/api/sales", async (req, res) => {
  try {
    const [rows] = await db.query("SELECT * FROM sales ORDER BY sale_date DESC");
    res.json(rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.post("/api/sales", async (req, res) => {
  const { product, region, amount, sale_date } = req.body;
  if (!product || !region || !amount || !sale_date) {
    return res.status(400).json({ error: "Campos obrigatórios ausentes." });
  }
  try {
    const [result] = await db.query(
      "INSERT INTO sales (product, region, amount, sale_date) VALUES (?, ?, ?, ?)",
      [product, region, amount, sale_date]
    );
    res.status(201).json({ id: result.insertId });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.put("/api/sales/:id", async (req, res) => {
  const { product, region, amount, sale_date } = req.body;
  try {
    await db.query(
      "UPDATE sales SET product = ?, region = ?, amount = ?, sale_date = ? WHERE id = ?",
      [product, region, amount, sale_date, req.params.id]
    );
    res.json({ updated: true });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.delete("/api/sales/:id", async (req, res) => {
  try {
    await db.query("DELETE FROM sales WHERE id = ?", [req.params.id]);
    res.json({ deleted: true });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// ---------- Estatísticas para os gráficos ----------

app.get("/api/stats/summary", async (req, res) => {
  try {
    const [rows] = await db.query(
      `SELECT
         COALESCE(SUM(amount), 0) AS total_revenue,
         COUNT(*) AS total_sales,
         COALESCE(AVG(amount), 0) AS average_ticket
       FROM sales`
    );
    res.json(rows[0]);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.get("/api/stats/by-month", async (req, res) => {
  try {
    const [rows] = await db.query(
      `SELECT DATE_FORMAT(sale_date, '%Y-%m') AS month, SUM(amount) AS revenue
       FROM sales
       GROUP BY month
       ORDER BY month`
    );
    res.json(rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.get("/api/stats/by-region", async (req, res) => {
  try {
    const [rows] = await db.query(
      `SELECT region, SUM(amount) AS revenue
       FROM sales
       GROUP BY region
       ORDER BY revenue DESC`
    );
    res.json(rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.get("/api/stats/by-product", async (req, res) => {
  try {
    const [rows] = await db.query(
      `SELECT product, COUNT(*) AS quantity, SUM(amount) AS revenue
       FROM sales
       GROUP BY product
       ORDER BY quantity DESC`
    );
    res.json(rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

const PORT = 3001;
app.listen(PORT, () => {
  console.log(`Servidor rodando em http://localhost:${PORT}`);
});