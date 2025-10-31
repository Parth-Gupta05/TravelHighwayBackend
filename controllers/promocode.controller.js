import { Promocode } from "../models/promocode.model.js";

const promoCode = async (req, res) => {
  let promocode = req.body.promocode || req.body.code || req.query?.promocode || req.headers["x-promocode"];

  if (!promocode || typeof promocode !== "string") {
    return res.status(400).json({ message: "Promocode not provided" });
  }

  promocode = promocode.trim();

  if (promocode.length === 0) {
    return res.status(400).json({ message: "Promocode is empty" });
  }

  try {
    const code = await Promocode.findOne({ code: promocode });
    if (code) {
      req.codevalid = code;
      return res.status(200).json(code);
    }

    return res.status(404).json({ message: "Invalid promo code.", codeValid: false });
  } catch (error) {
    console.error("Database error during promo code check:", error);
    return res.status(500).json({ message: "Server error during promo code validation.", codeValid: false });
  }
};

export default promoCode;