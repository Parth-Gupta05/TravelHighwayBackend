import express from "express";
import promoCode from "../controllers/promocode.controller.js";

const router = express.Router();

// POST /promocode/validate - Validate a promocode
router.post("/validate", promoCode);

export default router;