import { useEffect } from 'react'
import { X, Heart, ExternalLink } from 'lucide-react'
import { useQuery } from '@tanstack/react-query'
import { getBook, getAuthor, getCoverUrl } from '../api/books'
import { useFavoris } from '../context/FavorisContext'
import Loader from './Loader'

interface Props {
  bookKey: string | null
  onClose: () => void
}

export default function BookDrawer({ bookKey, onClose }: Props) {
  const { toggleFavori, isFavori } = useFavoris()

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', handleKey)
    return () => window.removeEventListener('keydown', handleKey)
  }, [onClose])

  const id = bookKey?.replace('/works/', '')

  const { data: book, isLoading } = useQuery({
    queryKey: ['book', id],
    queryFn: () => getBook(`/works/${id}`),
    enabled: !!id,
  })

  const { data: author } = useQuery({
    queryKey: ['author', book?.authors?.[0]?.author?.key],
    queryFn: () => getAuthor(book.authors[0].author.key),
    enabled: !!book?.authors?.[0]?.author?.key,
  })

  const coverId = book?.covers?.[0]
  const favori = bookKey ? isFavori(bookKey) : false

  const description = typeof book?.description === 'string'
    ? book.description
    : book?.description?.value ?? 'Aucune description disponible.'

  const bookData = {
    key: bookKey ?? '',
    title: book?.title ?? '',
    author_name: author ? [author.name] : [],
    cover_i: coverId,
  }

  return (
    <>
      {/* Overlay */}
      <div
        className={`fixed inset-0 bg-black/40 z-40 transition-opacity duration-300 ${
          bookKey ? 'opacity-100' : 'opacity-0 pointer-events-none'
        }`}
        onClick={onClose}
      />

      {/* Panneau latéral */}
      <div className={`fixed top-0 right-0 h-full w-full max-w-md bg-white shadow-2xl z-50 transform transition-transform duration-300 flex flex-col ${
        bookKey ? 'translate-x-0' : 'translate-x-full'
      }`}>

        {/* Header */}
        <div className="flex justify-between items-center px-6 py-4 border-b border-slate-200">
          <h2 className="font-semibold text-slate-900">Détail du livre</h2>
          <button
            onClick={onClose}
            className="p-2 hover:bg-slate-100 rounded-lg transition"
          >
            <X size={18} className="text-slate-500" />
          </button>
        </div>

        {/* Contenu scrollable */}
        <div className="flex-1 overflow-y-auto p-6">
          {isLoading ? (
            <Loader text="Chargement..." />
          ) : book ? (
            <div>

              {/* Couverture + titre */}
              <div className="flex gap-5 mb-6">
                <div className="w-28 h-40 bg-slate-100 rounded-xl overflow-hidden shadow-md shrink-0">
                  {coverId ? (
                    <img
                      src={getCoverUrl(coverId, 'M')}
                      alt={book.title}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center text-4xl">
                      📖
                    </div>
                  )}
                </div>
                <div>
                  <h3 className="font-bold text-slate-900 text-lg leading-tight mb-2">
                    {book.title}
                  </h3>
                  {author && (
                    <p className="text-amber-600 font-medium text-sm mb-2">
                      {author.name}
                    </p>
                  )}
                  {book.first_publish_date && (
                    <p className="text-slate-400 text-xs">
                      {book.first_publish_date}
                    </p>
                  )}
                </div>
              </div>

              {/* Sujets */}
              {book.subjects?.length > 0 && (
                <div className="mb-6">
                  <h4 className="text-xs font-semibold text-slate-400 uppercase tracking-widest mb-3">
                    Sujets
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {book.subjects.slice(0, 6).map((s: string) => (
                      <span
                        key={s}
                        className="bg-amber-50 text-amber-700 text-xs px-3 py-1 rounded-full"
                      >
                        {s}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              {/* Description */}
              <div className="mb-6">
                <h4 className="text-xs font-semibold text-slate-400 uppercase tracking-widest mb-3">
                  Description
                </h4>
                <p className="text-slate-600 text-sm leading-relaxed">
                  {description}
                </p>
              </div>

            </div>
          ) : (
            <p className="text-slate-400 text-center py-20">
              Impossible de charger ce livre
            </p>
          )}
        </div>

       {/* Footer */}
        {book && (
          <div className="border-t border-slate-200 p-6 flex gap-3">
            <button
              onClick={() => toggleFavori(bookData)}
              className={`flex-1 flex items-center justify-center gap-2 py-2.5 rounded-xl border transition text-sm font-medium ${
                favori
                  ? 'bg-red-500 border-red-500 text-white'
                  : 'border-slate-300 text-slate-600 hover:border-red-400'
              }`}
            >
              <Heart size={16} className={favori ? 'fill-white' : ''} />
              {favori ? 'Retiré des favoris' : 'Ajouter aux favoris'}
            </button>
          </div>
        )}
      </div>
    </>
  )
}