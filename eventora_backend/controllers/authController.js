import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";

const prisma = new PrismaClient();

export const login = async (req, res) => {
  try {
    console.log("=== LOGIN HIT ===");
    console.log("REQ BODY:", req.body);
    console.log("JWT SECRET:", process.env.JWT_SECRET);

    const { email, password } = req.body;

    const user = await prisma.user.findUnique({ where: { email } });
    console.log("USER FROM DB:", user);

    if (!user) {
      return res.status(401).json({ message: "Invalid email or password" });
    }

    const isMatch = await bcrypt.compare(password, user.password);
    console.log("PASSWORD MATCH:", isMatch);

    if (!isMatch) {
      return res.status(401).json({ message: "Invalid email or password" });
    }

    const token = jwt.sign(
      { id: user.id },
      process.env.JWT_SECRET,
      { expiresIn: "1d" }
    );

    console.log("JWT CREATED");

    return res.json({
      id: user.id,
      name: user.name,
      email: user.email,
      role: user.role,
      token,
    });
  } catch (err) {
    console.error("🔥 LOGIN CRASHED:", err);
    return res.status(500).json({ message: "Server error" });
  }
};
