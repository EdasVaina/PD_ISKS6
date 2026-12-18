import { Link } from 'react-router-dom'
import { challenges } from '../challenges'

export default function Home() {
  return (
    <>
      <h1 className="text-3xl font-bold mb-6">Užduotys</h1>
      <h1 className=" mb-8">Challengu sunkumas yra: 1-4 lengva, 5-8 vidutiniai, 9-10 sunkus.</h1>
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {challenges.map((c) => (
          <Link key={c.id} to={`/challenge/${c.id}`} className="card bg-base-200 hover:bg-base-300 transition-colors">
            <div className="card-body p-4">
              <h2 className="card-title">{c.title}</h2>
            </div>
          </Link>
        ))}
      </div>
      <footer className=' w-auto h-auto bg-accent'>
      </footer>
    </>
  )
}
