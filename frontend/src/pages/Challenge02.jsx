import { useState } from 'react'
import { submitFlag } from '../api'
import Profile from '../components/Profile'

const PASSWORDS = [
  'Qx7!rT#9vLm2',
  'purple-tractor-lantern-quiet',
  'Biscuit1992',
  'T4k!9zW@pB7e',
  'n8$Ew2!Hc5#Zq',
]

export default function Challenge02() {
  const [flag, setFlag] = useState('')
  const [result, setResult] = useState(null)

  async function check() {
    const { correct } = await submitFlag('02', flag)
    setResult(correct)
  }

  return (
    <div className='bg-base-200 my-4 max-w-4xl p-7 m-auto rounded-3xl'>
      <Profile></Profile>
      <div className='bg-base-300 my-4 max-w-4xl p-7 m-auto rounded-3xl'>
        <h1 className="text-3xl font-bold">Pamirštas slaptažodis</h1>
        <div className="flex flex-wrap items-center gap-2 mt-2">
          <span className="badge badge-success">Lengva</span>
          <span className="text-sm opacity-70">Įgūdžiai: Slaptažodžių saugumas, silpni slaptažodžiai, žodynų atakos, sąmoningumas apie slaptažodžius</span>
        </div>
        <p className="mt-2">Vis dar skaitinėju apie tą seną VPN įmonę. Keista, kiek informacijos liko internete, nors pati įmonė jau seniai nebeveikia.

          Radau vieno buvusio darbuotojo profilį. Atrodo, jis mėgo dalytis beveik viskuo apie savo gyvenimą.

          Įdomu, ar kada nors pagalvojo, kiek daug apie jį gali sužinoti visiškai nepažįstamas žmogus.

          Tikslas: nustatyti, kuris slaptažodis yra silpnas, nes sudarytas iš lengvai nuspėjamos asmeninės informacijos. </p>
        <img className="my-4 max-w-full rounded" src="/challenge02.png" alt="Gatvės vaizdas" />
        <p className="my-2">Užuomina: silpni slaptažodžiai sudaromi iš asmeninės informacijos ir nuspėjamų šablonų.</p>
        <p className="mt-2">Flag formatas: <code>{'CTF{password_name}'}</code></p>
        <p className="mb-4 text-sm opacity-70">Silpną slaptažodį rašykite mažosiomis raidėmis.</p>
        <input className="input" value={flag} onChange={(e) => setFlag(e.target.value)} />
        <button className="btn btn-primary" onClick={check}>Pateikti</button>
        {result === true && <p>Teisingai!</p>}
        {result === false && <p>Neteisingas flag'as.</p>}
        <h1>09:14 Marius: Ar tau irgi vakar neveikė prieiga prie serverio? <br />
          <br />
          09:15 Tomas: Jo, galvojau, kad eilinis atnaujinimas.<br />
          <br />
          09:16 Marius: Nežinau. Šiandien ryte dingo keli katalogai.<br />
          <br />
          09:16 Tomas: Kokie?<br />
          <br />
          09:17 Marius: Seni klientų prisijungimų žurnalai. Ir dar kažkokios atsarginės kopijos.<br />
          <br />
          09:18 Tomas: Gal tiesiog perkėlė?
          <br />
          09:19 Marius: Gal. Bet kodėl tada vakar vakare visi gavom laišką nekeisti jokių serverio nustatymų?<br />
          <br />
          09:21 Tomas: Girdėjau, kad kažkas nutiko su klientų duomenimis.<br />
          <br />
          09:22 Marius: Iš kur?<br />
          <br />
          09:23 Tomas: Nežinau, kažkas iš IT skyriaus minėjo. Sakė, kad dalis duomenų galėjo patekti į išorę.<br />
          <br />
          09:25 Marius: Keista, kad niekas mums nieko nesako.<br />
          <br />
          09:27 Tomas: Rytoj bus susirinkimas. Gal tada paaiškins.<br />
          <br />
          09:28 Tomas: Beje, kaip tavo šuo laikosi?<br />
          <br />
          09:29 Marius: Gerai, vakar vėl mano batus sugraužė :D<br />
          <br />
          09:28 Tomas: :D</h1>
      </div>
    </div>
  )
}
