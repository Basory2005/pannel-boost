import express from "express";
import fetch from "node-fetch";
import cors from "cors";

const app = express();
app.use(cors());
app.use(express.json());

const API_URL = "https://blesspanel.store/api/v2";
const API_KEY = "d4ebecd9a75779da80802d1f7c762cd7b398d1ddc42d2867b90e5b68a9ca2015";

let orders = [];

async function callAPI(data) {
  const res = await fetch(API_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ key: API_KEY, ...data })
  });
  return res.json();
}

app.get("/api/services", async (req, res) => {
  const data = await callAPI({ action: "services" });
  res.json(data);
});

app.get("/api/balance", async (req, res) => {
  const data = await callAPI({ action: "balance" });
  res.json(data);
});

app.post("/api/order", (req, res) => {
  const { service, link, quantity } = req.body;
  const id = orders.length + 1;
  orders.push({ id, service, link, quantity, status: "en attente" });
  res.json({ success: true, id, status: "en attente" });
});

app.post("/api/validate/:id", async (req, res) => {
  const order = orders.find(o => o.id == req.params.id);
  if (!order) return res.json({ success: false, msg: "Commande introuvable" });
  if (order.status === "payé") return res.json({ success: false, msg: "Déjà validé" });

  const result = await callAPI({
    action: "add",
    service: order.service,
    link: order.link,
    quantity: order.quantity
  });
  order.status = "payé";
  res.json({ success: true, result, order });
});

app.get("/api/status/:id", (req, res) => {
  const order = orders.find(o => o.id == req.params.id);
  if (!order) return res.json({ success: false, msg: "Commande introuvable" });
  res.json(order);
});

export default app;