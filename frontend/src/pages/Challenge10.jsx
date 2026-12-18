import { useState } from 'react'
import { submitFlag } from '../api'
import Profile from '../components/Profile'

const FILES = [
  { name: 'DNS žurnalas', href: '/evidence/dns_log.txt' },
  { name: 'HTTP žurnalas', href: '/evidence/http_log.txt' },
  { name: 'Ryšių žurnalas', href: '/evidence/connection_log.csv' },
]

export default function Challenge10() {
  const [flag, setFlag] = useState('')
  const [result, setResult] = useState(null)

  async function check() {
    const { correct } = await submitFlag('10', flag)
    setResult(correct)
  }

  return (
    <div className='bg-base-200 my-4 max-w-4xl p-7 m-auto rounded-3xl'>
      <Profile></Profile>
      <div className='bg-base-300 my-4 max-w-4xl p-7 m-auto rounded-3xl'>
        <h1 className="text-3xl font-bold">Paskutinis pėdsakas</h1>
        <div className="flex flex-wrap items-center gap-2 mt-2">
          <span className="badge badge-error">Sunki</span>
          <span className="text-sm opacity-70">Įgūdžiai: Tinklo srauto analizė, DNS tyrimas, HTTP analizė, įvykių chronologijos atkūrimas, įrodymų susiejimas</span>
        </div>
        <p className="mt-2">Pagaliau pavyko išsiaiškinti, ką reiškė ta paskutinė žinutė. Panašu, kad jie kalbėjo apie vieną iš senų įmonės serverių. Radau kelis su juo susijusius failus. Dar nespėjau visko peržiūrėti, bet kai kurios datos atrodo keistai. Pagal oficialią informaciją, tuo metu įmonė jau turėjo būti nutraukusi veiklą. Gal kažką ne taip supratau. Rytoj reikės dar kartą patikrinti.</p>
        <div className="flex flex-wrap gap-2 my-4">
          {FILES.map((f) => (
            <a key={f.href} className="btn btn-outline btn-sm" href={f.href} download>{f.name}</a>
          ))}
        </div>
        <p>Užuomina: nė vienas failas nepasakoja visos istorijos. Palyginkite įrašus visuose trijuose.</p>
        <p className="mt-2">Flag formatas: <code>{'CTF{server_date_code}'}</code></p>
        <p className="mb-4 text-sm opacity-70">Serveris yra pirmoji pagrindinio kompiuterio vardo dalis (mail.example.test atveju tai būtų mail). Data yra YYYY_MM_DD. Kodas yra parametro code reikšmė. Naudokite mažąsias raides ir tris dalis atskirkite pabraukimais.</p>
        <input className="input" value={flag} onChange={(e) => setFlag(e.target.value)} />
        <button className="btn btn-primary" onClick={check}>Pateikti</button>
        {result === true && <p>Teisingai!</p>}
        {result === false && <p>Neteisingas flag'as.</p>}
        <h1>09:12  IT vadovas: Gavome preliminarius incidento tyrimo rezultatus. Panašu, kad buvo pasiekta daugiau klientų duomenų, nei iš pradžių manėme. <br />
          <br />
          09:14  Finansų vadovas: Ar jau aišku, kiek klientų paveikta?<br />
          <br />
          09:16  IT vadovas: Kol kas ne. Bet turime pagrindo manyti, kad dalis duomenų buvo perduota į išorinį serverį.<br />
          <br />
          09:19  Finansų vadovas: Jeigu tai pasitvirtins, pasekmės gali būti rimtos.<br />
          <br />
          09:23  IT vadovas: Turėsime informuoti paveiktus klientus.<br />
          <br />
          09:27  Finansų vadovas: Vakar vadovybė vėl svarstė veiklos nutraukimo galimybę.<br />
          <br />
          09:28  IT vadovas: Dėl incidento?<br />
          <br />
          09:31  Finansų vadovas: Oficialiai dėl finansinių sunkumų.<br />
          <br />
          09:34  IT vadovas: Bet juk dar prieš mėnesį kalbėjome apie plėtrą.<br />
          <br />
          09:38  Finansų vadovas: Žinau.<br />
          <br />
          09:42  Finansų vadovas: Kol kas prašau šio pokalbio niekur neplatinti.</h1>
      </div>
    </div>
  )
}
