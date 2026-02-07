import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

export const addLog = async (userId, action) => {
  try {
    await prisma.log.create({
      data: { userId, action },
    });
  } catch (err) {
    console.error("Failed to create log:", err);
  }
};
