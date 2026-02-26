import mongoose from 'mongoose'

const followSchema=new mongoose.Schema(
    {
      followerId:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"User",
        required:true
      },
      followingId:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"User",
        required:true
      },
    },
    {timestamps:true}
)

followSchema.index({ followerId: 1, followingId: 1 }, { unique: true })

followSchema.pre('validate', function (next) {
  if (this.followerId && this.followingId && this.followerId.equals(this.followingId)) {
    return next(new Error('User cannot follow themselves'))
  }
  next()
})

const Follow=mongoose.model("Follow",followSchema)

export default Follow