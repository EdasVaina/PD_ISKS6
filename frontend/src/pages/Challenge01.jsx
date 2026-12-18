import { useState } from 'react'
import { submitFlag } from '../api'
import Profile from '../components/Profile'

export default function Challenge01() {
  const [flag, setFlag] = useState('')
  const [result, setResult] = useState(null)

  async function check() {
    const { correct } = await submitFlag('01', flag)
    setResult(correct)
  }

  return (
    <div className='bg-base-200 my-4 max-w-3xl p-7 m-auto rounded-3xl'>
      <Profile></Profile>
      <div className='bg-base-300 my-4 max-w-3xl p-4 m-auto rounded-3xl'>
        <h1 className="text-3xl font-bold">Kur aš esu?</h1>
        <div className="flex flex-wrap items-center gap-2 mt-2">
          <span className="badge badge-success">Lengva</span>
          <span className="text-sm opacity-70">Įgūdžiai: Geolokacija, Google Maps</span>
        </div>
        <p className="mt-2">Šiandien vaikščiodamas vėl praėjau pro šitą apleistą pastatą. Gal ir biški „eyesore“, palyginus su aplinkiniais pastatais, bet vis tiek kažkuo savotiškai gražus. Nežinau, man tokios vietos visada patiko. Įdomu, kaip čia viskas atrodė anksčiau. </p>
        <img className="my-4 max-w-full rounded" src="/challenge01.jpg" alt="Gatvės vaizdas" />
        <p>nustatyti, kuriame mieste yra pastatas.</p>
        <p className="mt-2">Flag formatas: <code>{'CTF{city_name}'}</code></p>
        <p className="mb-4 text-sm opacity-70">Naudokite mažąsias raides ir tarpus keiskite pabraukimais, pavyzdžiui <code>{'CTF{new_york}'}</code>.</p>
        <input className="input" value={flag} onChange={(e) => setFlag(e.target.value)} />
        <button className="btn btn-primary" onClick={check}>Pateikti</button>
        {result === true && <p>Teisingai!</p>}
        {result === false && <p>Neteisingas flag'as.</p>}
      </div>
    </div>
  )
}
