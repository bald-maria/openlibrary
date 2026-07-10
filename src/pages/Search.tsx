import { useState } from 'react'
import { useQuery } from '@tanstack/react-query'
import { useSearchParams } from 'react-router-dom'
import { searchBooks } from '../api/books'
import BookCard from '../components/BookCard'
import BookDrawer from '../components/BookDrawer'
import Loader from '../components/Loader'
import EmptyState from '../components/EmptyState'

export default function Search() {
  const [searchParams] = useSearchParams()
  const query = searchParams.get('q') ?? ''
  const [selectedBook, setSelectedBook] = useState<string | null>(null)

  const { data, isLoading } = useQuery({
    queryKey: ['search', query],
    queryFn: () => searchBooks(query),
    enabled: !!query,
  })

  const books = data?.docs ?? []

  if (isLoading) return <Loader text="Recherche en cours..." />

  return (
    <div className="max-w-6xl mx-auto px-8 py-12">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-slate-900 mb-1">
          Résultats pour "{query}"
        </h1>
        <p className="text-slate-400 text-sm">{data?.numFound ?? 0} livres trouvés</p>
      </div>

      {books.length === 0 ? (
        <EmptyState
          message="Aucun livre trouvé"
          linkText="Retour à l'accueil"
          linkTo="/"
        />
      ) : (
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
          {books.map((book: any) => (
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