import mongoose, { Schema } from "mongoose";

const experienceSchema=new Schema({
    // name, location, detail, dates, timeslots, about(one liner)
    name:{
        type: String
    },
    location:{
        type:String
    },
    detail:{
        type:String
    },
    dates:{
        type:[Date]
    },
    timeslots:{
        type:[
            {
                time:{
                    type:String
                },
                slotsQty:{
                    type:Number
                }
            }
        ]
    },
    about:{
        type:String
    },
    image:{
        type:String
    },
    price:{
        type:Number
    }
})

export const Experience=mongoose.model('Experience',experienceSchema)