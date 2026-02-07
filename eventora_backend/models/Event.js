import mongoose from "mongoose";

const eventSchema = new mongoose.Schema({
  name: { type: String, required: true },
  date: { type: String, required: true },
  day: { type: String },
  location: { type: String },
  revenue: { type: Number, default: 0 },
  expense: { type: Number, default: 0 },
  profit: { type: Number, default: 0 },
  time: { type: String },
  image: { type: String },
});

export default mongoose.model("Event", eventSchema);
