import mongoose from 'mongoose'

const playlistSchema=new mongoose.Schema(
    {
     title:{
        type:String,
        required:true,
        trim:true
     },
     ownerId:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"User",
    required:true
     },
     mediaIds:{
        type:[{
          type:mongoose.Schema.Types.ObjectId,
          ref:"Media"
        }],
        default:[]
     },
     isPrivate:{
        type:Boolean,
        default:false
     }
    },
    {timestamps:true}
)

const Playlist=mongoose.model("Playlist",playlistSchema)
export default Playlist