import { useState } from 'react'
import { submitFlag } from '../api'
import Profile from '../components/Profile'

// Real HTML comment, inserted into the page so it is visible in the browser's inspector.
const HIDDEN_COMMENT = '<!-- Congratulations! internal_archive -->'

export default function Challenge05() {
  const [flag, setFlag] = useState('')
  const [result, setResult] = useState(null)

  async function check() {
    const { correct } = await submitFlag('05', flag)
    setResult(correct)
  }

  return (
    <div className='bg-base-200 my-4 max-w-4xl p-7 m-auto rounded-3xl'>
      <Profile></Profile>
      <div className='bg-base-300 my-4 max-w-4xl p-7 m-auto rounded-3xl'>
        <h1 className="text-3xl font-bold">Patikrink mane!</h1>
        <div className="flex flex-wrap items-center gap-2 mt-2">
          <span className="badge badge-warning">Vidutinė</span>
          <span className="text-sm opacity-70">Įgūdžiai: HTML tikrinimas, naršyklės kūrėjo įrankiai, informacijos atskleidimas</span>
        </div>
        <p className="mt-2">Radau seną jų svetainę. Keista, kad ji vis dar veikia, nors įmonė bankrutavo prieš tiek metų. Dauguma puslapių tušti arba nebeveikia. Atrodo, kad kažkas tiesiog ištrynė viską, kas buvo nereikalinga. Bet kam tada apskritai palikti svetainę? Gal tiesiog niekas nepasivargino jos išjungti.</p>
        <div className="border border-base-300 rounded-box my-4 overflow-hidden">
          <div className="bg-base-300 px-4 py-2 text-xs font-mono opacity-70">https://VPNcompanija.test</div>
          <div className="p-6 border-4 rounded-2xl bg-base-200">
            <h2 className="text-2xl font-bold">- - - VPN - - -</h2>
            <p className="my-2">Jūsų privatumas. Mūsų pažadas.</p>
            <ul className="list-disc ml-6 my-3">
              <li>Pranešimas apie veiklos nutraukimą</li>
              <li>Informuojame, kad „- - - - VPN“ paslaugų teikimas yra nutrauktas.</li>
              <li>Dėkojame visiems klientams, kurie naudojosi mūsų paslaugomis.</li>
            </ul>
            <p className="text-sm opacity-70">Dėl papildomos informacijos prašome kreiptis į klientų aptarnavimo skyrių.</p>
            <div dangerouslySetInnerHTML={{ __html: HIDDEN_COMMENT }} />
          </div>
        </div>
        <p>Užuomina: aukščiau esančiame puslapyje naudokite naršyklės Inspect Element (kūrėjo įrankius)</p>
        <p className="mt-2">Flag formatas: <code>{'CTF{flag_text}'}</code></p>
        <input className="input" value={flag} onChange={(e) => setFlag(e.target.value)} />
        <button className="btn btn-primary" onClick={check}>Pateikti</button>
        {result === true && <p>Teisingai!</p>}
        {result === false && <p>Neteisingas flag'as.</p>}
      </div>
    </div>
  )
}
