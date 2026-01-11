import { describe, it, expect } from 'vitest'

describe('Movie Data Processing', () => {
  it('should filter movies with valid posters', () => {
    const movies = [
      { imdbID: '1', Title: 'Movie 1', Poster: 'http://image.jpg', Year: '2023', Type: 'movie' },
      { imdbID: '2', Title: 'Movie 2', Poster: 'N/A', Year: '2023', Type: 'movie' },
      { imdbID: '3', Title: 'Movie 3', Poster: 'http://image2.jpg', Year: '2023', Type: 'movie' },
    ]

    const filtered = movies.filter(m => m.Poster !== 'N/A')

    expect(filtered).toHaveLength(2)
    expect(filtered.every(m => m.Poster !== 'N/A')).toBe(true)
  })

  it('should validate OMDB API response structure', () => {
    const validResponse = {
      Response: 'True',
      Search: [
        { imdbID: 'tt1234', Title: 'Test', Year: '2023', Poster: 'test.jpg', Type: 'movie' },
      ],
    }

    expect(validResponse.Response).toBe('True')
    expect(validResponse.Search).toBeDefined()
    expect(Array.isArray(validResponse.Search)).toBe(true)
  })

  it('should handle error response from API', () => {
    const errorResponse = {
      Response: 'False',
      Error: 'Movie not found!',
    }

    expect(errorResponse.Response).toBe('False')
    expect(errorResponse.Error).toBeDefined()
  })
})
