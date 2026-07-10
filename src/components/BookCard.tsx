import { Heart } from 'lucide-react'
import { useFavoris } from '../context/FavorisContext'
import { getCoverUrl } from '../api/books'

interface Book {
  key: string
  title: string
  author_name?: string[]
  cover_i?: number
  first_publish_year?: number
}

interface Props {
  book: Book
  onSelect: (key: string) => void
}

export default function BookCard({ book, onSelect }: Props) {
  const { toggleFavori, isFavori } = useFavoris()
  const favori = isFavori(book.key)

  return (
    <div className="bg-white border border-slate-200 rounded-2xl overflow-hidden hover:border-amber-400 hover:shadow-md transition group">

      {/* Couverture — clique ouvre le drawer */}
      <div
        className="h-56 bg-slate-100 overflow-hidden cursor-pointer"
        onClick={() => onSelect(book.key)}
      >
        {book.cover_i ? (
          <img
            src={getCoverUrl(book.cover_i)}
            alt={book.title}
            className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center">
            <span className="text-5xl">📖</span>
          </div>
        )}
      </div>

      {/* Infos */}
      <div className="p-4 flex justify-between items-start">
        <div
          className="flex-1 min-w-0 cursor-pointer"
          onClick={() => onSelect(book.key)}
        >
          <h3 className="font-semibold text-slate-900 text-sm mb-1 truncate hover:text-amber-600 transition">
            {book.title}
          </h3>
          <p className="text-slate-400 text-xs truncate">
            {book.author_name?.[0] ?? 'Auteur inconnu'}
          </p>
          {book.first_publish_year && (
            <p className="text-slate-300 text-xs mt-1">{book.first_publish_year}</p>
          )}
        </div>

        {/* Bouton favori */}
        <button
          onClick={(e) => {
            e.stopPropagation()
            toggleFavori(book)
          }}
          className="ml-2 p-1 hover:scale-110 transition shrink-0"
        >
          <Heart
            size={18}
            className={favori ? 'fill-red-500 text-red-500' : 'text-slate-300'}
          />
        </button>
      </div>

    </div>
  )
}