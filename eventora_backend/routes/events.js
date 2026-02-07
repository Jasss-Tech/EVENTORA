// routes/events.js
import express from "express";
import {
  getEvents,
  getEventById,
  createEvent,
  updateEvent,
  deleteEvent,
} from "../controllers/eventController.js";

import { authenticate, authorizeRoles } from "../middleware/authMiddleware.js";

const router = express.Router();

// Public route to fetch all events (any logged-in user)
router.get("/", authenticate, getEvents);

// Public route to fetch a single event
router.get("/:id", authenticate, getEventById);

// Create event (MANAGER and SUPER_ADMIN)
router.post("/", authenticate, authorizeRoles("MANAGER", "SUPER_ADMIN"), createEvent);

// Update event (MANAGER and SUPER_ADMIN)
router.put("/:id", authenticate, authorizeRoles("MANAGER", "SUPER_ADMIN"), updateEvent);

// Delete event (MANAGER and SUPER_ADMIN)
router.delete("/:id", authenticate, authorizeRoles("MANAGER", "SUPER_ADMIN"), deleteEvent);

export default router;
