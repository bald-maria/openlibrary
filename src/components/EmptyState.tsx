import { Link } from 'react-router-dom'

interface Props {
  message: string
  linkText?: string
  linkTo?: string
}

export default function EmptyState({ message, linkText, linkTo }: Props) {
  return (
    <div className="text-center py-32">
      <p className="text-6xl mb-4">Livres</p>
      <p className="text-slate-500 mb-4">{message}</p>
      {linkText && linkTo && (
        <Link to={linkTo} className="text-amber-600 hover:underline text-sm">
          {linkText} →
        </Link>
      )}
    </div>
  )
}