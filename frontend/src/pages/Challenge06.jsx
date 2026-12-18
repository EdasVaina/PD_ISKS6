import { useState } from 'react'
import { submitFlag } from '../api'
import Profile from '../components/Profile'

export default function Challenge06() {
  const [flag, setFlag] = useState('')
  const [result, setResult] = useState(null)

  async function check() {
    const { correct } = await submitFlag('06', flag)
    setResult(correct)
  }

  return (
    <div className='bg-base-200 my-4 max-w-4xl p-7 m-auto rounded-3xl'>
      <Profile></Profile>
      <div className='bg-base-300 my-4 max-w-4xl p-7 m-auto rounded-3xl'>
        <h1 className="text-3xl font-bold">Pikseliai nemeluoja</h1>
        <div className="flex flex-wrap items-center gap-2 mt-2">
          <span className="badge badge-warning">Vidutinė</span>
          <span className="text-sm opacity-70">Įgūdžiai: Steganografija, paslėpta informacija, vaizdo analizė</span>
        </div>
        <p className="mt-2">Šiandien radau kelias senas jų biuro nuotraukas. Visai jauki vieta buvo. Augalai, popieriai, kažkieno palikti puodeliai ant stalų. Keista žiūrėti į tokias nuotraukas žinant, kad tos įmonės jau nebėra. Vieną nuotrauką kažkodėl išsisaugojau. Nežinau, tiesiog patiko.</p>
        <img className="my-4 max-w-full rounded" src="/challenge06.png" alt="Kalnų peizažas" />
        <a className="btn btn-outline btn-sm" href="/challenge06.png" download>Atsisiųsti paveikslėlį</a>
        <p className="my-4">Užuomina: žinutė paslėpta mažiausiai reikšmingais pikselių spalvų bitais. Ją gali atskleisti internetinis L*B steg***g**f**os dekoderis.</p>
        <p className="mt-2">Flag formatas: <code>{'CTF{hidden_message}'}</code></p>
        <input className="input" value={flag} onChange={(e) => setFlag(e.target.value)} />
        <button className="btn btn-primary" onClick={check}>Pateikti</button>
        {result === true && <p>Teisingai!</p>}
        {result === false && <p>Neteisingas flag'as.</p>}
      </div>
    </div>
  )
}
