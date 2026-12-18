import { useState } from 'react'
import { submitFlag } from '../api'
import Profile from '../components/Profile'

const CIPHERTEXT = 'qrw_hyhubwklqj_zdv_ghohwhg'

export default function Challenge04() {
  const [flag, setFlag] = useState('')
  const [result, setResult] = useState(null)

  async function check() {
    const { correct } = await submitFlag('04', flag)
    setResult(correct)
  }

  return (
    <div className='bg-base-200 my-4 max-w-4xl p-7 m-auto rounded-3xl'>
      <Profile></Profile>
      <div className='bg-base-300 my-4 max-w-4xl p-7 m-auto rounded-3xl'>
        <h1 className="text-3xl font-bold">Slapta žinutė</h1>
        <div className="flex flex-wrap items-center gap-2 mt-2">
          <span className="badge badge-success">Lengva</span>
          <span className="text-sm opacity-70">Įgūdžiai: Klasikinė kriptografija, Cezario šifras, keitinių šifras</span>
        </div>
        <p className="mt-2">Vakar vėl užsukau į tos VPN įmonės tinklaraštį. Paskaičiau kelis senus įrašus ir komentarus. Po vienu straipsniu radau kažkokį keistą komentarą. Iš pradžių galvojau, kad tiesiog nesąmones kažkas parašė, bet dabar nesu toks tikras.</p>
        <pre className="bg-base-200 rounded p-3 my-4 text-lg">{CIPHERTEXT}</pre>
        <p>Gal kas gali padėti?</p>
        <p>Užuomina: kiekviena raidė buvo pastumta tuo pačiu pozicijų skaičiumi abėcėlėje. Pastumkite raides atgal, kad atšifruotumėte.</p>
        <p className="mt-2">Flag formatas: <code>{'CTF{decoded_message}'}</code></p>
        <p className="mb-4 text-sm opacity-70">Naudokite mažąsias raides ir tarpus keiskite pabraukimais.</p>
        <input className="input" value={flag} onChange={(e) => setFlag(e.target.value)} />
        <button className="btn btn-primary" onClick={check}>Pateikti</button>
        {result === true && <p>Teisingai!</p>}
        {result === false && <p>Neteisingas flag'as.</p>}
      </div>
    </div>
  )
}
