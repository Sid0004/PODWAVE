import mongoose from 'mongoose'

const mediaSchema=new mongoose.Schema(
    {
     title:{
         type: String,
      required: true,
      trim: true,
     },
     artistId:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"User",
        required:true
     },
     audioUrl:{
        type:String,
        required:true
     },
     coverImageUrl:{
        type:String,
     },
     duration:{
        type:Number,
        required:true,
        min:1,
        validate:{
          validator:Number.isInteger,
          message:'Duration must be an integer number of seconds'
        }
     },
     genre:{
        type:String,
        required:true,
        trim:true
     },
     type:{
        type:String,
        required:true,
        enum:['song','podcast'],
     },
     playCount:{
        type:Number,
        default:0,
        min:0
     }
    },
    {timestamps:true}
)

const Media=mongoose.model("Media",mediaSchema);
export default Media