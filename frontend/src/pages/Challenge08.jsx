import { useState } from 'react'
import { submitFlag } from '../api'
import Profile from '../components/Profile'

const REPOS = [
  { name: 'weather-bot', created: '2021-08-02', readme: 'Nedidelis pokalbių robotas, pranešantis orų prognozę. Sukurtas Skylark skydeliui.' },
  { name: 'hello-sparrow', created: '2019-03-12', readme: 'Mano pirmoji saugykla. Ankstyvas Nightingale prototipas – mažo paukščių giesmių atpažintuvo.' },
  { name: 'rust-notes', created: '2022-01-20', readme: 'Pastabos mokantis Rust.' },
]

export default function Challenge08() {
  const [flag, setFlag] = useState('')
  const [result, setResult] = useState(null)

  async function check() {
    const { correct } = await submitFlag('08', flag)
    setResult(correct)
  }

  return (
    <div className='bg-base-200 my-4 max-w-4xl p-7 m-auto rounded-3xl'>
      <Profile></Profile>
      <div className='bg-base-300 my-4 max-w-4xl p-7 m-auto rounded-3xl'>
        <h1 className="text-3xl font-bold">Skaitmeninis detektyvas</h1>
        <div className="flex flex-wrap items-center gap-2 mt-2">
          <span className="badge badge-warning">Vidutinė</span>
          <span className="text-sm opacity-70">Įgūdžiai: Skaitmeninio pėdsako tyrimas, naudotojo vardų paieška, GitHub OSINT, informacijos susiejimas</span>
        </div>
        <p className="mt-2">Radau vieną iš žmonių, kurie anksčiau dirbo toje įmonėje. Panašu, kad jis išėjo dar prieš bankrotą. Jo senas tinklaraštis vis dar prieinamas, nors paskutinis įrašas parašytas prieš daugelį metų. Įdomiausia, kad kai kurie jo projektai niekur nedingo. Kartais pagalvoju, kiek dalykų internete tiesiog laukia, kol kas nors juos suras.</p>
        <div className="grid gap-3 md:grid-cols-3 my-4">
          <div className="card bg-base-200">
            <div className="card-body p-4 text-sm">
              <h2 className="card-title text-base">Viešas profilis</h2>
              <div className="font-bold">Wren A. (@pixel_wren)</div>
              <div>Meistravimo entuziastas. Kava. Savaitgalių hakeris. Mano kodas yra paskyroje wren-codes.</div>
            </div>
          </div>
          <div className="card bg-base-200">
            <div className="card-body p-4 text-sm">
              <h2 className="card-title text-base">Tinklaraštis: kodėl pradėjau programuoti</h2>
              <div>Vis dar prisimenu, kaip įkėliau savo pirmąją saugyklą. Ji buvo maža, bet mano, ir niekada nesigailėjau.</div>
            </div>
          </div>
          <div className="card bg-base-200">
            <div className="card-body p-4 text-sm">
              <h2 className="card-title text-base">GitHub: wren-codes</h2>
              <ul className="space-y-2">
                {REPOS.map((r) => (
                  <li key={r.name}>
                    <div className="font-mono font-bold">{r.name}</div>
                    <div className="opacity-70">Sukurta {r.created}</div>
                    <div>{r.readme}</div>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
        <p>Užuomina: susiekite naudotojo vardą su GitHub paskyra, tada patikrinkite, kuri saugykla buvo sukurta pirmiausia.</p>
        <p className="mt-2">Flag formatas: <code>{'CTF{pavyzdys}'}</code></p>
        <p className="mb-4 text-sm opacity-70">Naudokite mažąsias raides.</p>
        <input className="input" value={flag} onChange={(e) => setFlag(e.target.value)} />
        <button className="btn btn-primary" onClick={check}>Pateikti</button>
        {result === true && <p>Teisingai!</p>}
        {result === false && <p>Neteisingas flag'as.</p>}
      </div>
    </div>
  )
}
