import { User } from '~/server/models/User'
import { connectDB } from '~/server/utils/mongodb'
import type { ApiError } from '~/types/error'

export default defineEventHandler(async (event) => {
  try {
    const query = getQuery(event)
    const userId = query.userId as string

    if (!userId) {
      throw createError({
        statusCode: 400,
        message: 'User ID is required',
      })
    }

    if (userId === '000000000000000000000000') {
      return {
        success: true,
        favoriteMovies: [],
      }
    }

    await connectDB()

    const user = await User.findById(userId)

    if (!user) {
      throw createError({
        statusCode: 404,
        message: 'User not found',
      })
    }

    return {
      success: true,
      favoriteMovies: user.favoriteMovies,
    }
  }

  catch (error: unknown) {
    const apiError = error as ApiError
    throw createError({
      statusCode: apiError.statusCode || 500,
      message: apiError.message || 'Failed to get favorites',
    })
  }
})
