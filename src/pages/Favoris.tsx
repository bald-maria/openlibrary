import { useState } from 'react'
import { Heart } from 'lucide-react'
import { useFavoris } from '../context/FavorisContext'
import BookCard from '../components/BookCard'
import BookDrawer from '../components/BookDrawer'
import EmptyState from '../components/EmptyState'

export default function Favoris() {
  const { favoris } = useFavoris()
  const [selectedBook, setSelectedBook] = useState<string | null>(null)

  return (
    <div className="max-w-6xl mx-auto px-8 py-12">
      <div className="flex items-center gap-3 mb-10">
        <Heart className="fill-red-500 text-red-500" size={28} />
        <h1 className="text-3xl font-bold text-slate-900">Mes favoris</h1>
        <span className="bg-amber-500 text-white text-sm rounded-full px-3 py-1">
          {favoris.length}
        </span>
      </div>

      {favoris.length === 0 ? (
        <EmptyState
          message="Aucun livre en favoris pour le moment"
          linkText="Explorer les livres"
          linkTo="/"
        />
      ) : (
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
          {favoris.map(book => (
            <BookCard
              key={book.key}
              book={book}
              onSelect={setSelectedBook}
            />
          ))}
        </div>
      )}

      {/* Drawer */}
      <BookDrawer
        bookKey={selectedBook}
        onClose={() => setSelectedBook(null)}
      />
    </div>
  )
}