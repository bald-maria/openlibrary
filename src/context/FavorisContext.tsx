import { createContext, useContext, useState } from 'react'

interface Book {
  key: string
  title: string
  author_name?: string[]
  cover_i?: number
  first_publish_year?: number
}

interface FavorisContextType {
  favoris: Book[]
  toggleFavori: (book: Book) => void
  isFavori: (key: string) => boolean
}

const FavorisContext = createContext<FavorisContextType>({} as FavorisContextType)

export function FavorisProvider({ children }: { children: React.ReactNode }) {
  const [favoris, setFavoris] = useState<Book[]>([])

  const toggleFavori = (book: Book) => {
    setFavoris(prev =>
      prev.find(f => f.key === book.key)
        ? prev.filter(f => f.key !== book.key)
        : [...prev, book]
    )
  }

  const isFavori = (key: string) => favoris.some(f => f.key === key)

  return (
    <FavorisContext.Provider value={{ favoris, toggleFavori, isFavori }}>
      {children}
    </FavorisContext.Provider>
  )
}

export const useFavoris = () => useContext(FavorisContext)