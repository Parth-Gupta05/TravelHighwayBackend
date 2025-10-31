import { PromoCode } from "../models/promocode.model"; // Assuming correct path

const promoCode = async (req, res, next) => {
  let promocode = req.body.promoCode || req.body.code;

  if (!promocode || typeof promocode !== "string") {
    return next();
  }

  promocode = promocode.trim();

  if (promocode.length > 0) {
    try {
      const code = await PromoCode.findOne({ code: promocode });
      if (code) {
        req.codevalid = code;

        return next();
      } else {
        return res.status(404).json({
          message: "Invalid promo code.",
          codeValid: false,
        });
      }
    } catch (error) {
      console.error("Database error during promo code check:", error);
      return res.status(500).json({
        message: "Server error during promo code validation.",
        codeValid: false,
      });
    }
  } else {
    return next();
  }
};

export default promoCode;