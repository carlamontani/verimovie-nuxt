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

    if (password.length < 4) {
      throw createError({
        statusCode: 400,
        message: 'Password must be at least 4 characters',
      })
    }

    const existingUser = await User.findOne({ username })
    if (existingUser) {
      throw createError({
        statusCode: 400,
        message: 'Username already exists',
      })
    }

    const user = await User.create({
      username,
      password,
      favoriteMovies: [],
    })

    return {
      success: true,
      user: {
        id: user._id,
        username: user.username,
      },
    }
  }
  catch (error: unknown) {
    const apiError = error as ApiError
    throw createError({
      statusCode: apiError.statusCode || 500,
      message: apiError.message || 'Failed to remove favorite',
    })
  }
})
