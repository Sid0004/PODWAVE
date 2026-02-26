import mongoose from 'mongoose'

const interactionSchema=new mongoose.Schema(
    {
     userId:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"User",
        required:true
     },
     mediaId:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"Media",
        required:true
     },
     type:{
        type:String,
        required:true,
        enum:['like','saved_to_library'],
     }
    },
    {timestamps:true}
)

interactionSchema.index({ userId: 1, mediaId: 1, type: 1 }, { unique: true })

const Interaction=mongoose.model("Interaction",interactionSchema)
export default Interaction