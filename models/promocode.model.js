import mongoose, { Schema } from "mongoose";

const promocodeSchema=new Schema({
    code:{
        type:String
    },
    value:{
        type:Number
    }
})

export const Promocode=mongoose.model('Promocode',promocodeSchema)