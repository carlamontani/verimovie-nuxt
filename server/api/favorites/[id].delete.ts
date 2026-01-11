import { User } from '~/server/models/User'
import { connectDB } from '~/server/utils/mongodb'
import type { FavoriteMovie } from '~/types/movie'
import type { ApiError } from '~/types/error'

export default defineEventHandler(async (event) => {
  try {
    const movieId = getRouterParam(event, 'id')
    const { userId } = await readBody(event)

    if (!userId || !movieId) {
      throw createError({
        statusCode: 400,
        message: 'User ID and movie ID are required',
      })
    }

    if (userId === '000000000000000000000000') {
      return {
        success: true,
        message: 'Test user - favorites not persisted',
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

    user.favoriteMovies = user.favoriteMovies.filter(
      (fav: FavoriteMovie) => fav.imdbID !== movieId,
    )

    await user.save()

    return {
      success: true,
      favoriteMovies: user.favoriteMovies,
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
