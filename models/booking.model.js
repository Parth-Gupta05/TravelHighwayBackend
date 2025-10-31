import mongoose, { Schema } from "mongoose";

const bookingSchema=new Schema({
    // experience(id), user(id), date, timeslot, qty, total, taxes, promocode, net total paid, ref id, image
    
    experienceid:{
        type:Schema.Types.ObjectId,
        ref:'experiences'
    },
    userid:{
        type:Schema.Types.ObjectId,
        ref:'users'
    },
    date:{
        type:String
    },
    timeslot:{
        type:String
    },
    quantity:{
        type:Number
    },
    total:{
        type: Number
    },
    taxes:{
        type: Number
    },
    promocode:{
        type: String
    },
    netTotalPaid:{
        type:Number
    },
    refId:{
        type:String
    }
})

export const Booking=mongoose.model('Booking',bookingSchema)