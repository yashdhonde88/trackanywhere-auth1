import express from "express";
import { newId, readStore, writeStore } from "../storage/store.js";

const router = express.Router();

router.post("/", (req, res) => {
  const { name, phone, vehiclesCount, plan = "Business", industry = "Transport & Logistics", notes = "" } = req.body;
  if (!name || !phone || !vehiclesCount) {
    return res.status(400).json({ error: "Name, phone, and vehicle count are required." });
  }

  const demo = {
    id: newId(),
    name: String(name).trim(),
    phone: String(phone).trim(),
    vehiclesCount: Math.max(1, Number(vehiclesCount) || 1),
    plan,
    industry,
    notes: String(notes).trim(),
    createdAt: new Date().toISOString()
  };

  const store = readStore();
  store.demos.push(demo);
  writeStore(store);

  return res.status(201).json({
    message: "Demo request saved.",
    demo
  });
});

export default router;
