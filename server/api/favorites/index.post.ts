import { User } from '~/server/models/User'
import { connectDB } from '~/server/utils/mongodb'

export default defineEventHandler(async (event) => {
  try {
    const { userId, movie } = await readBody(event)

    if (!userId || !movie) {
      throw createError({
        statusCode: 400,
        message: 'User ID and movie data are required',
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

    const exists = user.favoriteMovies.some(
      (fav: User) => fav.imdbID === movie.imdbID,
    )

    if (exists) {
      throw createError({
        statusCode: 400,
        message: 'Movie already in favorites',
      })
    }

    user.favoriteMovies.push({
      imdbID: movie.imdbID,
      title: movie.title,
      year: movie.year,
      poster: movie.poster,
    })

    await user.save()

    return {
      success: true,
      favoriteMovies: user.favoriteMovies,
    }
  }
  catch (error: unknown) {
    const statusCode = error instanceof Error && 'statusCode' in error
      ? (error as unknown).statusCode
      : 500
    const message = error instanceof Error
      ? error.message
      : 'Failed to add favorite'
    throw createError({
      statusCode,
      message,
    })
  }
})
