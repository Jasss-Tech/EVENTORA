// routes/societies.js
import express from "express";
import {
  getAllSocieties,
  getSocietyById,
  createSociety,
  updateSociety,
  deleteSociety,
} from "../controllers/societyController.js";

import { authenticate, authorizeRoles } from "../middleware/authMiddleware.js";

const router = express.Router();

// Anyone logged in can view societies
router.get("/", authenticate, getAllSocieties);
router.get("/:id", authenticate, getSocietyById);

// Only Super Admin can manage societies
router.post("/", authenticate, authorizeRoles("SUPER_ADMIN"), createSociety);
router.put("/:id", authenticate, authorizeRoles("SUPER_ADMIN"), updateSociety);
router.delete("/:id", authenticate, authorizeRoles("SUPER_ADMIN"), deleteSociety);

export default router;
