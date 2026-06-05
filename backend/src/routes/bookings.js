import { Router } from "express";
import Booking from "../models/Booking.js";

const router = Router();

router.get("/", async (_req, res) => {
  try {
    const bookings = await Booking.find().sort({ createdAt: -1 });
    res.json(bookings);
  } catch (error) {
    res.status(500).json({ message: "Could not fetch bookings", error: error.message });
  }
});

router.post("/", async (req, res) => {
  try {
    const { carName, customerName, phone, pickupDate, returnDate } = req.body;

    if (!carName || !customerName || !phone || !pickupDate || !returnDate) {
      return res.status(400).json({ message: "All booking fields are required" });
    }

    const booking = await Booking.create({
      carName,
      customerName,
      phone,
      pickupDate,
      returnDate
    });

    res.status(201).json(booking);
  } catch (error) {
    res.status(500).json({ message: "Could not create booking", error: error.message });
  }
});

export default router;
