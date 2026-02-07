import express from "express";
import { PrismaClient } from "@prisma/client";
import { authenticate, authorizeRoles } from "../middleware/authMiddleware.js";

const prisma = new PrismaClient();
const router = express.Router();

// Get all logs (Super Admin only)
router.get("/", authenticate, authorizeRoles("SUPER_ADMIN"), async (req, res) => {
  try {
    const logs = await prisma.log.findMany({
      include: { user: { select: { id: true, name: true, email: true } } },
      orderBy: { createdAt: "desc" },
    });
    res.json(logs);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Error fetching logs" });
  }
});

export default router;
