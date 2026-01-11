import mongoose from 'mongoose'

const userSchema = new mongoose.Schema({
  username: {
    type: String,
    required: true,
    unique: true,
  },
  password: {
    type: String,
    required: true,
  },
  favoriteMovies: [{
    imdbID: String,
    title: String,
    year: String,
    poster: String,
    addedAt: {
      type: Date,
      default: Date.now,
    },
  }],
}, {
  timestamps: true,
})

export const User = mongoose.models.User || mongoose.model('User', userSchema)
