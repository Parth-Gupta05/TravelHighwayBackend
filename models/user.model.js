import mongoose, { Schema } from "mongoose";
const userSchema=new Schema({
    // email, password, booking(ref id), userName
    userName:{
        type:String
    },
    email:{
        type:String
    },
    password:{
        type:String
    },
    bookingref:{
        type:Schema.Types.ObjectId,
        ref:"bookings"
    }
})

export const User=mongoose.model('User',userSchema)