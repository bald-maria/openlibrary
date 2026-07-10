import { Link, useNavigate } from 'react-router-dom'
import { Search, Heart, BookOpen } from 'lucide-react'
import { useState } from 'react'
import { useFavoris } from '../context/FavorisContext'

export default function Navbar() {
  const { favoris } = useFavoris()
  const [query, setQuery] = useState('')
  const navigate = useNavigate()

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault()
    if (query.trim()) {
      navigate(`/search?q=${encodeURIComponent(query.trim())}`)
      setQuery('')
    }
  }

  return (
    <nav className="bg-white border-b border-slate-200 px-8 py-4 flex justify-between items-center sticky top-0 z-50 shadow-sm">

      {/* Logo */}
      <Link to="/" className="flex items-center gap-2">
        <div className="w-8 h-8 bg-amber-500 rounded-lg flex items-center justify-center">
          <BookOpen size={16} className="text-white" />
        </div>
        <span className="font-bold text-slate-900 text-lg">BiblioApp</span>
      </Link>

      {/* Barre de recherche */}
      <form onSubmit={handleSearch} className="flex-1 max-w-md mx-8">
        <div className="relative">
          <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            value={query}
            onChange={e => setQuery(e.target.value)}
            placeholder="Rechercher un livre, un auteur..."
            className="w-full pl-9 pr-4 py-2 border border-slate-300 rounded-lg text-sm focus:outline-none focus:border-amber-400 transition"
          />
        </div>
      </form>

      {/* Favoris */}
      <Link to="/favoris" className="flex items-center gap-2 hover:text-amber-600 transition">
        <div className="relative">
          <Heart size={20} className={favoris.length > 0 ? 'fill-red-500 text-red-500' : 'text-slate-400'} />
          {favoris.length > 0 && (
            <span className="absolute -top-2 -right-2 bg-amber-500 text-white text-xs rounded-full w-4 h-4 flex items-center justify-center">
              {favoris.length}
            </span>
          )}
        </div>
        <span className="text-sm text-slate-600">Favoris</span>
      </Link>

    </nav>
  )
}