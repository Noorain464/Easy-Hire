import cors from 'cors'
import express from 'express'
import rateLimit from 'express-rate-limit'
import helmet from 'helmet'
import mongoose from 'mongoose'
import { Feedback } from './models/Feedback.js'

export const app = express()
const allowedOrigins = (process.env.CLIENT_ORIGIN || 'http://localhost:5173')
  .split(',')
  .map(origin => origin.trim())
  .filter(Boolean)

app.use(helmet())
app.use(cors({
  origin(origin, callback) {
    if (!origin || allowedOrigins.includes(origin)) {
      callback(null, true)
      return
    }
    callback(new Error('Origin is not allowed by CORS.'))
  },
}))
app.use(express.json({ limit: '10kb' }))

app.get('/api/health', (_request, response) => {
  response.json({ status: 'ok', database: mongoose.connection.readyState === 1 ? 'connected' : 'disconnected' })
})

app.get('/api/feedback', async (_request, response, next) => {
  try {
    const feedback = await Feedback.find({ isPublic: true })
      .sort({ createdAt: -1 })
      .limit(12)
      .select('name isAnonymous rating message createdAt')
      .lean()

    response.json(feedback.map(item => ({
      id: item._id.toString(),
      name: item.isAnonymous ? 'Anonymous' : item.name,
      rating: item.rating,
      message: item.message,
      createdAt: item.createdAt,
    })))
  } catch (error) {
    next(error)
  }
})

const feedbackLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 5,
  standardHeaders: 'draft-7',
  legacyHeaders: false,
  message: { message: 'Too many feedback submissions. Please try again later.' },
})

app.post('/api/feedback', feedbackLimiter, async (request, response, next) => {
  try {
    const body = request.body || {}
    const name = typeof body.name === 'string' ? body.name.trim() : ''
    const message = typeof body.message === 'string' ? body.message.trim() : ''
    const rating = Number(body.rating)
    const isAnonymous = body.isAnonymous === true
    const isPublic = body.isPublic === true

    if (!Number.isInteger(rating) || rating < 1 || rating > 5) {
      return response.status(400).json({ message: 'Choose a rating from 1 to 5 stars.' })
    }
    if (message.length < 5 || message.length > 800) {
      return response.status(400).json({ message: 'Feedback must be between 5 and 800 characters.' })
    }
    if (!isAnonymous && (!name || name.length > 60)) {
      return response.status(400).json({ message: 'Enter a name up to 60 characters, or choose anonymous.' })
    }

    const saved = await Feedback.create({ name: isAnonymous ? '' : name, isAnonymous, rating, message, isPublic })
    response.status(201).json({
      message: 'Thank you for sharing your feedback.',
      isPublic: saved.isPublic,
      feedback: saved.isPublic ? {
        id: saved._id.toString(),
        name: saved.isAnonymous ? 'Anonymous' : saved.name,
        rating: saved.rating,
        message: saved.message,
        createdAt: saved.createdAt,
      } : null,
    })
  } catch (error) {
    next(error)
  }
})

app.use((error, _request, response, _next) => {
  if (error.message === 'Origin is not allowed by CORS.') {
    return response.status(403).json({ message: 'This website is not allowed to access the feedback service.' })
  }
  console.error(error)
  response.status(500).json({ message: 'The feedback service is temporarily unavailable.' })
})

