import { useState } from 'react'
import { submitFlag } from '../api'
import Profile from '../components/Profile'

const CIPHERTEXT = '03_pukcab_ohce'

export default function Challenge09() {
  const [flag, setFlag] = useState('')
  const [result, setResult] = useState(null)

  async function check() {
    const { correct } = await submitFlag('09', flag)
    setResult(correct)
  }

  return (
    <div className='bg-base-200 my-4 max-w-4xl p-7 m-auto rounded-3xl'>
      <Profile></Profile>
      <div className='bg-base-300 my-4 max-w-4xl p-7 m-auto rounded-3xl'>
        <h1 className="text-3xl font-bold">Šifrų krūva</h1>
        <div className="flex flex-wrap items-center gap-2 mt-2">
          <span className="badge badge-error">Sunki</span>
          <span className="text-sm opacity-70">Įgūdžiai: kriptoanalizė</span>
        </div>
        <p className="mt-2">Radau seną dviejų tos įmonės darbuotojų susirašinėjimą. Iš pradžių nieko ypatingo, tiesiog įprasti pokalbiai apie darbą. Bet paskutinės žinutės pasirodė kažkokios keistos. Vienas jų atsiuntė kažkokį nesuprantamą tekstą ir po to pokalbis tiesiog baigėsi.</p>
        <pre className="bg-base-200 rounded p-3 my-4 text-lg">{CIPHERTEXT}</pre>
        <p className="my-2">Užuomina: Kartais norint pasiekti seniausią informaciją, pirmiausia reikia pašalinti naujausią. Įsivaizduok lėkščių krūvą: paskutinė uždėta lėkštė nuimama pirmoji. Pagalvok apie principą LIFO (Last In, First Out). Kokia tvarka simboliai būtų išimami iš tokios struktūros?</p>
        <p className="mt-2">Flag formatas: <code>{'CTF{decoded_message}'}</code></p>
        <p className="mb-4 text-sm opacity-70">Naudokite mažąsias raides ir tarpus keiskite pabraukimais.</p>
        <input className="input" value={flag} onChange={(e) => setFlag(e.target.value)} />
        <button className="btn btn-primary" onClick={check}>Pateikti</button>
        {result === true && <p>Teisingai!</p>}
        {result === false && <p>Neteisingas flag'as.</p>}
        <h1>Marius: IT šiandien prašė visų pasikeisti slaptažodžius. <br />
          <br />
          Tomas: Kodėl?<br />
          <br />
          Marius: Nežinau. Sakė, kad kažkas bandė jungtis prie senų paskyrų.<br />
          <br />
          Tomas: O tu pasikeitei?<br />
          <br />
          Marius: Jo, šiandien ryte.<br />
          <br />
          Tomas: Geriau vėliau negu niekada :D</h1>
      </div>
    </div>
  )
}
