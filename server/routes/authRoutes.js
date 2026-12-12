import express from "express";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import { newId, readStore, writeStore } from "../storage/store.js";
import { requireAuth } from "../middleware/auth.js";

const router = express.Router();

function signToken(userId) {
  const secret = process.env.JWT_SECRET || "trackanywhere_local_dev_secret_key";
  return jwt.sign({ userId }, secret, { expiresIn: "7d" });
}

function sanitizeUser(user) {
  return {
    id: user.id,
    name: user.name,
    email: user.email,
    phone: user.phone,
    company: user.company,
    plan: user.plan
  };
}

router.post("/register", async (req, res) => {
  try {
    const { name, email, password, phone = "", company = "", plan = "Business" } = req.body;
    if (!name || !email || !password) {
      return res.status(400).json({ error: "Name, email, and password are required." });
    }
    if (String(password).length < 6) {
      return res.status(400).json({ error: "Password must be at least 6 characters." });
    }

    const normalizedEmail = String(email).toLowerCase().trim();
    const store = readStore();
    if (store.users.some((u) => u.email === normalizedEmail)) {
      return res.status(409).json({ error: "An account with this email already exists." });
    }

    const passwordHash = await bcrypt.hash(String(password), 10);
    const user = {
      id: newId(),
      name: String(name).trim(),
      email: normalizedEmail,
      phone: String(phone).trim(),
      company: String(company).trim(),
      plan,
      passwordHash,
      createdAt: new Date().toISOString()
    };

    store.users.push(user);
    store.vehicles.push(
      {
        _id: newId(),
        ownerId: user.id,
        regNumber: "MH-12-TR-4821",
        vehicleType: "Truck",
        driverName: "Ramesh Kumar",
        branch: "Pune",
        status: "Moving",
        ignition: true,
        engineCut: false,
        speedKmh: 56,
        fuelPercent: 72,
        location: "NH-48, Pune"
      },
      {
        _id: newId(),
        ownerId: user.id,
        regNumber: "GJ-01-MK-1094",
        vehicleType: "Milk Tanker",
        driverName: "Suresh Patel",
        branch: "Ahmedabad",
        status: "Moving",
        ignition: true,
        engineCut: false,
        speedKmh: 44,
        fuelPercent: 64,
        location: "Anand Dairy Route"
      },
      {
        _id: newId(),
        ownerId: user.id,
        regNumber: "MP-09-JC-7712",
        vehicleType: "JCB / Excavator",
        driverName: "Vikram Singh",
        branch: "Indore",
        status: "Idle",
        ignition: true,
        engineCut: false,
        speedKmh: 0,
        fuelPercent: 51,
        location: "Site B, Indore"
      }
    );
    writeStore(store);

    const token = signToken(user.id);
    return res.status(201).json({ token, user: sanitizeUser(user) });
  } catch (err) {
    return res.status(500).json({ error: err.message || "Failed to register user." });
  }
});

router.post("/login", async (req, res) => {
  try {
    const { email, password } = req.body;
    if (!email || !password) {
      return res.status(400).json({ error: "Email and password are required." });
    }

    const store = readStore();
    const user = store.users.find((u) => u.email === String(email).toLowerCase().trim());
    if (!user) {
      return res.status(401).json({ error: "Invalid email or password." });
    }

    const valid = await bcrypt.compare(String(password), user.passwordHash);
    if (!valid) {
      return res.status(401).json({ error: "Invalid email or password." });
    }

    const token = signToken(user.id);
    return res.json({ token, user: sanitizeUser(user) });
  } catch (err) {
    return res.status(500).json({ error: err.message || "Login failed." });
  }
});

router.get("/me", requireAuth, (req, res) => {
  const store = readStore();
  const user = store.users.find((u) => u.id === req.userId);
  if (!user) {
    return res.status(404).json({ error: "User not found." });
  }
  return res.json({ user: sanitizeUser(user) });
});

export default router;
