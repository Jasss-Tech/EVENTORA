import { predictRisk } from "../controllers/event.controller.js";

import express from "express";
import {
  createEvent,
  getAllEvents,
  getEventById,
  updateEvent,
  deleteEvent,
  getEventAnalytics,   // 🔥 ADD THIS
} from "../controllers/event.controller.js";

import { authenticate } from "../middleware/authMiddleware.js";

const router = express.Router();

router.get("/stats/summary", authenticate, getEventAnalytics);

router.post("/", authenticate, createEvent);
router.get("/", authenticate, getAllEvents);
router.get("/:id", authenticate, getEventById);
router.put("/:id", authenticate, updateEvent);
router.delete("/:id", authenticate, deleteEvent);


import { predictProfit } from "../controllers/event.controller.js";

router.post(
  "/ai/predict-profit",
  authenticate,
  predictProfit
);

router.post(
  "/ai/risk",
  authenticate,
  predictRisk
);


export default router;
