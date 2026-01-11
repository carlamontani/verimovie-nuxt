export interface MovieSummary {
  imdbID: string
  Title: string
  Year: string
  Type: string
  Poster: string
}

export interface MovieDetail extends MovieSummary {
  Runtime: string
  Rated: string
  Plot: string
  Director: string
  Actors: string
  Genre: string
  Awards: string
  imdbRating: string
}

export interface OMDBSearchResponse {
  Search?: MovieSummary[]
  totalResults?: string
  Response: 'True' | 'False'
  Error?: string
}

export interface OMDBMovieResponse {
  Response: 'True' | 'False'
  Error?: string
}

export interface FavoriteMovie {
  imdbID: string
  title: string
  year: string
  poster: string
}
