import { Link } from 'react-router-dom'

export default function NotFound() {
  return (
    <div>
      <h1 className="text-3xl font-bold mb-2">Puslapis nerastas</h1>
      <Link to="/" className="link">Atgal į užduotis</Link>
    </div>
  )
}
