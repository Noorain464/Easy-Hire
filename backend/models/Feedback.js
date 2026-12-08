import mongoose from 'mongoose'

const feedbackSchema = new mongoose.Schema({
  name: {
    type: String,
    trim: true,
    maxlength: 60,
    default: '',
  },
  isAnonymous: {
    type: Boolean,
    default: true,
  },
  rating: {
    type: Number,
    required: true,
    min: 1,
    max: 5,
  },
  message: {
    type: String,
    required: true,
    trim: true,
    minlength: 5,
    maxlength: 800,
  },
  isPublic: {
    type: Boolean,
    default: false,
  },
}, { timestamps: true })

feedbackSchema.index({ isPublic: 1, createdAt: -1 })

export const Feedback = mongoose.model('Feedback', feedbackSchema)
