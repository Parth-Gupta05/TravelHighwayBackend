import { nanoid } from "nanoid";
import { Booking } from "../models/booking.model.js";
import { Experience } from "../models/experiences.model.js";

export const booking = async (req, res) => {
  // experience(id), user(id), date, timeslot, qty, total, taxes, promocode, net total paid, ref id, image

  try {
    const {
      experienceId,
      userId,
      date,
      timeslot,
      quantity,
      total,
      taxes,
      promocode,
      netTotalPaid,
    } = req.body;

    if (
      experienceId == "" ||
      userId == "" ||
      date == null ||
      timeslot == null ||
      quantity == null ||
      total == null ||
      taxes == null ||
      promocode == "" ||
      netTotalPaid == null
    ) {
      res.status(400).send({
        message: "Needed all the values",
        reqfields: {
          experienceId,
          userId,
          date,
          timeslot,
          quantity,
          total,
          taxes,
          promocode,
          netTotalPaid,
        },
      });
    }
    const refId = await nanoid();

    const bookingCreate = await Booking.create({
      experienceId,
      userId,
      date,
      timeslot,
      quantity,
      total,
      taxes,
      promocode,
      netTotalPaid,
      refId,
    });

    // Find and update the experience, decrementing the slotsQty for the matching timeslot
    const slotupdatedexp = await Experience.findOneAndUpdate(
      { 
        _id: experienceId,
        "timeslots": {
            $elemMatch: {
                "time": timeslot,
                "slotsQty": { $gte: quantity } // ⬅️ Ensures the SAME slot has enough quantity
            }
        },
      },
      {
        $inc: { "timeslots.$.slotsQty": -quantity }
      },
      {
        new: true,
        runValidators: true
      }
    );

    if (!slotupdatedexp) {
      return res.status(400).send({
        message: "Not enough slots available for the selected timeslot",
      });
    }

    console.log(slotupdatedexp);

    res.status(200).send({
      message: "booking created successfully",
      bookingCreate,
    });
  } catch (error) {
    console.log("booking.controller " + error);
    res.status(500).send({
      message: "Internal Server Error",
      error,
    });
  }
};
