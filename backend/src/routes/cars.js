import { Router } from "express";

const router = Router();

const cars = [
  {
    id: 1,
    name: "Toyota Corolla",
    type: "Sedan",
    seats: 5,
    pricePerDay: 45,
    image: "https://images.unsplash.com/photo-1623869675781-80aa31012a5a?auto=format&fit=crop&w=900&q=80"
  },
  {
    id: 2,
    name: "Hyundai Creta",
    type: "SUV",
    seats: 5,
    pricePerDay: 65,
    image: "https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?auto=format&fit=crop&w=900&q=80"
  },
  {
    id: 3,
    name: "Mercedes C-Class",
    type: "Luxury",
    seats: 5,
    pricePerDay: 120,
    image: "https://images.unsplash.com/photo-1552519507-da3b142c6e3d?auto=format&fit=crop&w=900&q=80"
  }
];

router.get("/", (_req, res) => {
  res.json(cars);
});

export default router;
