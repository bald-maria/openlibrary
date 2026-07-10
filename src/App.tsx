import { Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar'
import Home from './pages/Home'
import Search from './pages/Search'
import Detail from './pages/Detail'
import Favoris from './pages/Favoris'

export default function App() {
  return (
    <div className="min-h-screen bg-slate-50">
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/search" element={<Search />} />
        <Route path="/books/:id" element={<Detail />} />
        <Route path="/favoris" element={<Favoris />} />
      </Routes>
    </div>
  )
}