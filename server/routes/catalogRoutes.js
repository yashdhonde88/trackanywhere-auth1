import express from "express";

const router = express.Router();

const PLANS = [
  { id: "Start", annualPrice: 2500, monthlyApprox: 208, range: "1–10 Vehicles" },
  { id: "Business", annualPrice: 5000, monthlyApprox: 417, range: "11–50 Vehicles", popular: true },
  { id: "Fleet", annualPrice: 10000, monthlyApprox: 833, range: "51+ Vehicles" },
  { id: "Enterprise", annualPrice: 0, monthlyApprox: 0, range: "Custom Quote" }
];

router.get("/", (_req, res) => {
  res.json({ plans: PLANS });
});

export default router;
