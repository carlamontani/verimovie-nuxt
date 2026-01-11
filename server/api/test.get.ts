import { connectDB } from '~/server/utils/mongodb'

export default defineEventHandler(async () => {
  try {
    await connectDB()
    return { success: true, message: 'MongoDB connected!' }
  }
  catch (error: unknown) {
    const message = error instanceof Error ? error.message : String(error)
    return { success: false, error: message }
  }
})
