import { User } from '~/server/models/User'
import { connectDB } from '~/server/utils/mongodb'
import type { ApiError } from '~/types/error'

export default defineEventHandler(async (event) => {
  try {
    await connectDB()

    const { username, password } = await readBody(event)

    if (!username || !password) {
      throw createError({
        statusCode: 400,
        message: 'Username and password are required',
      })
    }

    const user = await User.findOne({ username })
    if (!user || user.password !== password) {
      throw createError({
        statusCode: 401,
        message: 'Invalid credentials',
      })
    }

    return {
      success: true,
      user: {
        id: user._id,
        username: user.username,
        favoriteMovies: user.favoriteMovies,
      },
    }
  }
  catch (error: unknown) {
    const apiError = error as ApiError
    throw createError({
      statusCode: apiError.statusCode || 500,
      message: apiError.message || 'Login failed',
    })
  }
})
