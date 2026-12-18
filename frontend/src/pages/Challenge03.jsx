import { useState } from 'react'
import { submitFlag } from '../api'
import Profile from '../components/Profile'

export default function Challenge03() {
  const [flag, setFlag] = useState('')
  const [result, setResult] = useState(null)

  async function check() {
    const { correct } = await submitFlag('03', flag)
    setResult(correct)
  }

  return (
    <div className='bg-base-200 my-4 max-w-4xl p-7 m-auto rounded-3xl'>
      <Profile></Profile>
      <div className='bg-base-300 my-4 max-w-4xl p-7 m-auto rounded-3xl'>
        <h1 className="text-3xl font-bold">Paslėpta paveikslėlyje</h1>
        <div className="flex flex-wrap items-center gap-2 mt-2">
          <span className="badge badge-success">Lengva</span>
          <span className="text-sm opacity-70">Įgūdžiai: EXIF duomenų išgavimas, metaduomenų analizė</span>
        </div>
        <p className="mt-2">Tvarkiausi senas nuotraukas ir radau šitą, žiauriai apsidžiaugiau, aš galvojau, kad nebeturėjau jos nuotraukų. Net neprisimenu, kada ją dariau. Keista, kaip kartais gali visiškai pamiršti dieną, kurią kažkada norėjai prisiminti. Gal reikėtų dažniau peržiūrėti senus failus. Žiauriai tavęs pasiilgau…</p>
        <img className="my-4 max-w-full rounded" src="/challenge03.png" alt="Nuotrauka" />
        <a className="btn btn-outline btn-sm" href="/challenge03.png" download>Atsisiųsti paveikslėlį</a>
        <p></p>
        <p className="mt-2">Flag formatas: <code>{'CTF{YYYY_MM_DD}'}</code></p>
        <p className="mb-4 text-sm opacity-70">Naudokite nuotraukos darymo datą, o ne failo redagavimo datą.</p>
        <input className="input" value={flag} onChange={(e) => setFlag(e.target.value)} />
        <button className="btn btn-primary" onClick={check}>Pateikti</button>
        {result === true && <p>Teisingai!</p>}
        {result === false && <p>Neteisingas flag'as.</p>}
      </div>
    </div>
  )
}
