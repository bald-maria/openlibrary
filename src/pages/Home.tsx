import { useState } from 'react'
import { useQuery } from '@tanstack/react-query'
import { Link, useNavigate } from 'react-router-dom'
import { Search } from 'lucide-react'
import { getTrending } from '../api/books'
import BookCard from '../components/BookCard'
import BookDrawer from '../components/BookDrawer'
import Loader from '../components/Loader'

export default function Home() {
  const [query, setQuery] = useState('')
  const [selectedBook, setSelectedBook] = useState<string | null>(null)
  const navigate = useNavigate()

  const { data, isLoading } = useQuery({
    queryKey: ['trending'],
    queryFn: getTrending,
  })

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault()
    if (query.trim()) {
      navigate(`/search?q=${encodeURIComponent(query.trim())}`)
    }
  }

  const books = data?.works ?? []

  return (
    <div className="min-h-screen bg-slate-50">

      {/* Hero */}
      <div className="bg-gradient-to-br from-amber-600 via-amber-500 to-orange-400 text-white py-24 px-8">
        <div className="max-w-3xl mx-auto text-center">
          <h1 className="text-5xl font-bold mb-4 leading-tight">
            Explorez des millions<br />
            <span className="text-amber-100">de livres</span>
          </h1>
          <p className="text-amber-100 mb-10 text-lg">
            Recherchez, découvrez et sauvegardez vos livres préférés
          </p>

          <form onSubmit={handleSearch} className="flex gap-3 max-w-xl mx-auto">
            <div className="relative flex-1">
              <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
              <input
                type="text"
                value={query}
                onChange={e => setQuery(e.target.value)}
                placeholder="Titre, auteur, ISBN..."
                className="w-full pl-11 pr-4 py-3 rounded-xl text-slate-900 text-sm focus:outline-none focus:ring-2 focus:ring-amber-300"
              />
            </div>
            <button
              type="submit"
              className="bg-slate-900 hover:bg-slate-800 text-white px-6 py-3 rounded-xl text-sm font-medium transition"
            >
              Rechercher
            </button>
          </form>
        </div>
      </div>

      {/* Livres tendance */}
      <div className="max-w-6xl mx-auto px-8 py-16">
        <div className="flex justify-between items-center mb-8">
          <div>
            <h2 className="text-2xl font-bold text-slate-900">Tendances du jour</h2>
            <p className="text-slate-400 text-sm mt-1">Les livres les plus consultés</p>
          </div>
          <Link to="/search?q=bestseller" className="text-amber-600 hover:underline text-sm">
            Voir plus →
          </Link>
        </div>

        {isLoading ? (
          <Loader text="Chargement des tendances..." />
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
            {books.slice(0, 12).map((book: any) => (
              <BookCard
                key={book.key}
                book={book}
                onSelect={setSelectedBook}
              />
            ))}
          </div>
        )}
      </div>

      {/* Drawer */}
      <BookDrawer
        bookKey={selectedBook}
        onClose={() => setSelectedBook(null)}
      />

    </div>
  )
}