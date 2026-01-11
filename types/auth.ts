export interface FavoriteMovie {
  imdbID: string
  title: string
  year: string
  poster: string
}

export interface User {
  id: string
  username: string
  favoriteMovies: FavoriteMovie[]
  value?: string
}

export interface AuthResponse {
  success: boolean
  user?: User
  favoriteMovies?: FavoriteMovie[]
  message?: string
}
