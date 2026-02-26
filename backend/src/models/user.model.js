import mongoose from 'mongoose'

const userSchema = new mongoose.Schema(
  {
    username: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
      minlength: 3,
      maxlength: 30
    },
    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
      match: [/^\S+@\S+\.\S+$/, 'Please provide a valid email address']
    },
    password: {
      type: String,
      required: true
    },
    avatarUrl: {
      type: String
    },
    role: {
      type: String,
      required: true,
      enum: ['listener', 'artist', 'admin'],
      default: 'listener'
    }
  },
  { timestamps: true }
)

const User = mongoose.model('User', userSchema)

export default User