import axios from 'axios'

const BASE_URL = 'https://openlibrary.org'

// Image de couverture du livre
export const getCoverUrl = (coverId: number, size: 'S' | 'M' | 'L' = 'M') =>
  `https://covers.openlibrary.org/b/id/${coverId}-${size}.jpg`

// Rechercher des livres
export const searchBooks = (query: string, page = 1) =>
  axios
    .get(`${BASE_URL}/search.json`, {
      params: { q: query, page, limit: 12 },
    })
    .then(res => res.data)

// Détail d'un livre
export const getBook = (key: string) =>
  axios.get(`${BASE_URL}${key}.json`).then(res => res.data)

// Détail d'un auteur
export const getAuthor = (key: string) =>
  axios.get(`${BASE_URL}${key}.json`).then(res => res.data)

// Livres populaires (trending)
export const getTrending = () =>
  axios.get(`${BASE_URL}/trending/daily.json`).then(res => res.data)