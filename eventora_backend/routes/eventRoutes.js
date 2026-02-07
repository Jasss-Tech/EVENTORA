import express from "express";
import Event from "../models/Event.js";

const router = express.Router();

// Get all events
router.get("/", async (req, res) => {
  try {
    const events = await Event.find();
    res.json(events);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Add event
router.post("/", async (req, res) => {
  try {
    const { name, date, day, location, revenue, expense, time, image } = req.body;
    const profit = revenue - expense;

    const newEvent = new Event({
      name,
      date,
      day,
      location,
      revenue,
      expense,
      profit,
      time,
      image,
    });

    await newEvent.save();
    res.status(201).json(newEvent);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

// Update event
router.put("/:id", async (req, res) => {
  try {
    const { revenue, expense } = req.body;
    const profit = revenue - expense;

    const updatedEvent = await Event.findByIdAndUpdate(
      req.params.id,
      { ...req.body, profit },
      { new: true }
    );
    res.json(updatedEvent);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

// Delete event
router.delete("/:id", async (req, res) => {
  try {
    await Event.findByIdAndDelete(req.params.id);
    res.json({ message: "Event deleted successfully" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

export default router;
