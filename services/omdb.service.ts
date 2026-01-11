import type {
  MovieSummary,
  MovieDetail,
  OMDBSearchResponse,
  OMDBMovieResponse,
} from '~/types/movie'

const BASE_URL = 'https://www.omdbapi.com/'

export const getLatestMovies = async (): Promise<MovieSummary[]> => {
  const config = useRuntimeConfig()

  const searches = ['War', 'Princess', 'Barbie', 'What']
  const randomSearch = searches[Math.floor(Math.random() * searches.length)]

  const response = await $fetch<OMDBSearchResponse>(BASE_URL, {
    params: {
      apikey: config.public.omdbApiKey,
      s: randomSearch,
      type: 'movie',
      y: '2022',
    },
  })

  if (response.Response === 'True' && response.Search) {
    return response.Search
  }

  throw new Error(response.Error || 'No movies found')
}

export const searchMoviesByTitle = async (query: string): Promise<MovieSummary[]> => {
  const config = useRuntimeConfig()

  const response = await $fetch<OMDBSearchResponse>(BASE_URL, {
    params: {
      apikey: config.public.omdbApiKey,
      s: query,
      type: 'movie',
    },
  })

  if (response.Response === 'True' && response.Search) {
    return response.Search
  }

  throw new Error(response.Error || 'No movies found')
}

export const getMovieById = async (id: string): Promise<MovieDetail> => {
  const config = useRuntimeConfig()

  const response = await $fetch<MovieDetail & OMDBMovieResponse>(BASE_URL, {
    params: {
      apikey: config.public.omdbApiKey,
      i: id,
      plot: 'full',
    },
  })

  if (response.Response === 'True') {
    return response as unknown as MovieDetail
  }

  throw new Error(response.Error || 'Movie not found')
}
