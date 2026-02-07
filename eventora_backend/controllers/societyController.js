import { PrismaClient } from "@prisma/client";
const prisma = new PrismaClient();

// Get all societies
export const getAllSocieties = async (req, res) => {
  try {
    const societies = await prisma.society.findMany({
      orderBy: { name: "asc" },
    });
    res.json(societies);
  } catch (error) {
    res.status(500).json({ message: "Failed to fetch societies" });
  }
};

// Get a single society by ID
export const getSocietyById = async (req, res) => {
  const { id } = req.params;
  try {
    const society = await prisma.society.findUnique({
      where: { id: Number(id) }
    });
    if (!society) return res.status(404).json({ message: "Society not found" });
    res.json(society);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
};

// Create a new society
export const createSociety = async (req, res) => {
  const { name } = req.body;
  try {
    const newSociety = await prisma.society.create({
      data: { name }
    });
    res.status(201).json(newSociety);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
};

// Update an existing society
export const updateSociety = async (req, res) => {
  const { id } = req.params;
  const { name } = req.body;
  try {
    const updated = await prisma.society.update({
      where: { id: Number(id) },
      data: { name }
    });
    res.json(updated);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error or society not found" });
  }
};

// Delete a society
export const deleteSociety = async (req, res) => {
  const { id } = req.params;
  try {
    await prisma.society.delete({
      where: { id: Number(id) }
    });
    res.json({ message: "Society deleted successfully" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error or society not found" });
  }
};
