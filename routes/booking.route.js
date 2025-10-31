import express from "express";
import { booking } from "../controllers/booking.controller.js";

const router = express.Router();

// POST /booking - Create a new booking
router.post("/", booking);

export default router;
