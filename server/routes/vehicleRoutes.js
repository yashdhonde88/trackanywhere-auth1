import express from "express";
import { newId, readStore, writeStore } from "../storage/store.js";
import { requireAuth } from "../middleware/auth.js";

const router = express.Router();

router.use(requireAuth);

router.get("/", (req, res) => {
  const store = readStore();
  const vehicles = store.vehicles.filter((v) => v.ownerId === req.userId).reverse();
  return res.json({ vehicles });
});

router.post("/", (req, res) => {
  const {
    regNumber,
    vehicleType = "Truck",
    driverName = "Unassigned",
    branch = "Head Office",
    location = "Depot",
    status = "Parked",
    fuelPercent = 80
  } = req.body;

  if (!regNumber || !String(regNumber).trim()) {
    return res.status(400).json({ error: "Vehicle registration number is required." });
  }

  const ignition = status === "Moving" || status === "Idle";
  const speedKmh = status === "Moving" ? 45 : 0;

  const vehicle = {
    _id: newId(),
    ownerId: req.userId,
    regNumber: String(regNumber).trim().toUpperCase(),
    vehicleType,
    driverName: String(driverName).trim() || "Unassigned",
    branch: String(branch).trim() || "Head Office",
    location: String(location).trim() || "Depot",
    status,
    ignition,
    engineCut: false,
    speedKmh,
    fuelPercent: Number(fuelPercent) || 80,
    createdAt: new Date().toISOString()
  };

  const store = readStore();
  store.vehicles.push(vehicle);
  writeStore(store);

  return res.status(201).json({ vehicle });
});

router.patch("/:id", (req, res) => {
  const allowedFields = [
    "driverName",
    "branch",
    "status",
    "ignition",
    "engineCut",
    "speedKmh",
    "fuelPercent",
    "location"
  ];

  const store = readStore();
  const idx = store.vehicles.findIndex((v) => v._id === req.params.id && v.ownerId === req.userId);
  if (idx === -1) {
    return res.status(404).json({ error: "Vehicle not found." });
  }

  const updates = {};
  for (const key of allowedFields) {
    if (req.body[key] !== undefined) {
      updates[key] = req.body[key];
    }
  }

  if (updates.engineCut === true) {
    updates.ignition = false;
    updates.speedKmh = 0;
    updates.status = "Parked";
  }

  store.vehicles[idx] = { ...store.vehicles[idx], ...updates };
  writeStore(store);

  return res.json({ vehicle: store.vehicles[idx] });
});

router.delete("/:id", (req, res) => {
  const store = readStore();
  const initialLen = store.vehicles.length;
  store.vehicles = store.vehicles.filter((v) => !(v._id === req.params.id && v.ownerId === req.userId));
  if (store.vehicles.length === initialLen) {
    return res.status(404).json({ error: "Vehicle not found." });
  }
  writeStore(store);
  return res.json({ deletedId: req.params.id });
});

export default router;
