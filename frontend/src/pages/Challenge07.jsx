import { useState } from 'react'
import { submitFlag } from '../api'
import Profile from '../components/Profile'

const LOGS = [
  ['10:01:22', 'DNS', '192.168.1.10', 'example.com'],
  ['10:02:14', 'HTTP', '192.168.1.15', 'example.com'],
  ['10:02:40', 'DNS', '192.168.1.22', 'news-site.test'],
  ['10:02:55', 'HTTP', '192.168.1.22', 'news-site.test'],
  ['10:03:10', 'DNS', '192.168.1.10', 'mail.company.test'],
  ['10:03:48', 'DNS', '192.168.1.105', 'example.local'],
  ['10:04:02', 'HTTP', '192.168.1.105', 'example.local'],
  ['10:04:30', 'DNS', '192.168.1.15', 'cdn.static-files.test'],
  ['10:05:12', 'HTTP', '192.168.1.10', 'mail.company.test'],
  ['10:05:47', 'DNS', '192.168.1.31', 'example.com'],
  ['10:06:03', 'HTTP', '192.168.1.31', 'example.com'],
  ['10:06:35', 'HTTP', '192.168.1.22', 'cdn.static-files.test'],
]

export default function Challenge07() {
  const [flag, setFlag] = useState('')
  const [result, setResult] = useState(null)

  async function check() {
    const { correct } = await submitFlag('07', flag)
    setResult(correct)
  }

  return (
    <div className='bg-base-200 my-4 max-w-4xl p-7 m-auto rounded-3xl'>
      <Profile></Profile>
      <div className='bg-base-300 my-4 max-w-4xl p-7 m-auto rounded-3xl'>
        <h1 className="text-3xl font-bold">Kas kalba?</h1>
        <div className="flex flex-wrap items-center gap-2 mt-2">
          <span className="badge badge-warning">Vidutinė</span>
          <span className="text-sm opacity-70">Įgūdžiai: Tinklo srauto analizė, IP adresai, DNS, HTTP užklausos, žurnalų tyrimas</span>
        </div>
        <p className="mt-2">Kuo daugiau skaitau apie šitą įmonę, tuo mažiau suprantu, kas iš tikrųjų nutiko. Radau kelis senus jų sistemos žurnalus. Nelabai suprantu, kodėl jie apskritai buvo palikti viešai. Kažkas čia keisto, tik niekaip nesuprantu, kas būtent. Gal čia nieko ypatingo. Bet kažkodėl negaliu nustoti apie tai galvoti.</p>
        <div className="overflow-x-auto my-4">
          <table className="table table-zebra table-sm font-mono">
            <thead>
              <tr><th>Laikas</th><th>Tipas</th><th>Įrenginys (šaltinis)</th><th>Pasiektas adresas</th></tr>
            </thead>
            <tbody>
              {LOGS.map((row) => (
                <tr key={row.join('|')}>{row.map((cell, i) => <td key={i}>{cell}</td>)}</tr>
              ))}
            </tbody>
          </table>
        </div>
        <p></p>
        <p className="mt-2">Flag formatas: <code>{'CTF{ip.address}'}</code></p>
        <p className="mb-4 text-sm opacity-70">Įrašykite įrenginio IP adresą ir taškus pakeiskite pabraukimais.</p>
        <input className="input" value={flag} onChange={(e) => setFlag(e.target.value)} />
        <button className="btn btn-primary" onClick={check}>Pateikti</button>
        {result === true && <p>Teisingai!</p>}
        {result === false && <p>Neteisingas flag'as.</p>}
      </div>
    </div>
  )
}
