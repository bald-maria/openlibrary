import { useQuery } from '@tanstack/react-query'
import { useParams, Link } from 'react-router-dom'
import { Heart } from 'lucide-react'
import { getBook, getAuthor, getCoverUrl } from '../api/books'
import { useFavoris } from '../context/FavorisContext'
import Loader from '../components/Loader'

export default function Detail() {
  const { id } = useParams()
  const { toggleFavori, isFavori } = useFavoris()

  const { data: book, isLoading } = useQuery({
    queryKey: ['book', id],
    queryFn: () => getBook(`/works/${id}`),
  })

  const { data: author } = useQuery({
    queryKey: ['author', book?.authors?.[0]?.author?.key],
    queryFn: () => getAuthor(book.authors[0].author.key),
    enabled: !!book?.authors?.[0]?.author?.key,
  })

  if (isLoading) return <Loader text="Chargement du livre..." />

  const coverId = book?.covers?.[0]
  const favori = isFavori(`/works/${id}`)

  const bookData = {
    key: `/works/${id}`,
    title: book?.title ?? '',
    author_name: author ? [author.name] : [],
    cover_i: coverId,
  }

  const description = typeof book?.description === 'string'
    ? book.description
    : book?.description?.value ?? 'Aucune description disponible.'

  return (
    <div className="max-w-4xl mx-auto px-8 py-12">

      <Link to="/" className="text-amber-600 hover:underline text-sm mb-8 inline-block">
          Retour
      </Link>

      <div className="flex flex-col md:flex-row gap-10">

        {/* Couverture */}
        <div className="shrink-0">
          <div className="w-48 h-64 bg-slate-100 rounded-xl overflow-hidden shadow-lg">
            {coverId ? (
              <img
                src={getCoverUrl(coverId, 'L')}
                alt={book?.title}
                className="w-full h-full object-cover"
              />
            ) : (
              <div className="w-full h-full flex items-center justify-center text-5xl">
                livre
              </div>
            )}
          </div>

          {/* Bouton favori */}
          <button
            onClick={() => toggleFavori(bookData)}
            className={`mt-4 w-full flex items-center justify-center gap-2 py-2 rounded-xl border transition text-sm ${
              favori
                ? 'bg-red-500 border-red-500 text-white'
                : 'border-slate-300 text-slate-600 hover:border-red-400'
            }`}
          >
            <Heart size={16} className={favori ? 'fill-white' : ''} />
            {favori ? 'Retiré des favoris' : 'Ajouter aux favoris'}
          </button>
        </div>

        {/* Infos */}
        <div className="flex-1">
          <h1 className="text-4xl font-bold text-slate-900 mb-2">{book?.title}</h1>

          {author && (
            <p className="text-amber-600 font-medium mb-6">{author.name}</p>
          )}

          {/* Sujets */}
          {book?.subjects?.slice(0, 5).map((s: string) => (
            <span key={s} className="inline-block bg-amber-50 text-amber-700 text-xs px-3 py-1 rounded-full mr-2 mb-2">
              {s}
            </span>
          ))}

          <div className={`mt-6 p-6 rounded-xl ${!book?.subjects?.length ? 'mt-0' : ''} bg-slate-50`}>
            <h2 className="font-semibold text-slate-900 mb-3">Description</h2>
            <p className="text-slate-600 text-sm leading-relaxed">{description}</p>
          </div>
        </div>

      </div>
    </div>
  )
}
