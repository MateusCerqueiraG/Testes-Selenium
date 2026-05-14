const express = require("express");
const fs = require("fs");
const cors = require("cors");
const bodyParser = require("body-parser");

const app = express();
const PORT = 3000;

app.use(cors());
app.use(bodyParser.json());
app.use(express.static("public"));

const DB_FILE = "./db.json";

function readDB() {
  return JSON.parse(fs.readFileSync(DB_FILE));
}

function saveDB(data) {
  fs.writeFileSync(DB_FILE, JSON.stringify(data, null, 2));
}

/* USERS */
app.get("/users", (req, res) => {
  const db = readDB();
  res.json(db.users);
});

/* REGISTER */
app.post("/register", (req, res) => {
  const db = readDB();
  const { user, password } = req.body;

  const exists = db.users.find(u => u.user === user);

  if (exists) {
    return res.status(400).json({ message: "Usuário já existe" });
  }

  db.users.push({
    id: Date.now(),
    user,
    password
  });

  saveDB(db);

  res.json({ message: "Usuário criado com sucesso" });
});

/* ORDERS */
app.get("/orders", (req, res) => {
  const db = readDB();
  res.json(db.orders);
});

app.post("/orders", (req, res) => {
  const db = readDB();

  db.orders.push({
    id: Date.now(),
    piece: req.body.piece,
    quantity: req.body.quantity
  });

  saveDB(db);

  res.json({ message: "Pedido criado" });
});

app.listen(PORT, () => {
  console.log(`Servidor rodando em http://localhost:${PORT}`);
});

app.delete("/orders/:id", (req, res) => {
  const db = readDB();

  const id = Number(req.params.id);

  db.orders = db.orders.filter(order => order.id !== id);

  saveDB(db);

  res.json({ message: "Pedido removido com sucesso" });
});