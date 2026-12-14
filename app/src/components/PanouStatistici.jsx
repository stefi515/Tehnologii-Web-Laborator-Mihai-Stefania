import { useEffect, useState } from 'react'
import { getStatistici } from '../api/statistici.js'

// Laboratorul 5: acelasi panou ca la laboratorul 4, dar cifrele nu se mai calculeaza
// in interfata. Le calculeaza serverul, in SQL, cu COUNT si SUM (ruta /api/statistici).
// "versiune" se schimba cand se adauga sau se sterge o destinatie, ca panoul sa ceara cifrele din nou.
export default function PanouStatistici({ versiune }) {
  const [prag, setPrag] = useState(3)
  const [tara, setTara] = useState('')
  const [cifre, setCifre] = useState(null)
  const [eroare, setEroare] = useState(null)

  useEffect(() => {
    let activ = true
    getStatistici(prag, tara.trim())
      .then((date) => {
        if (activ) {
          setCifre(date)
          setEroare(null)
        }
      })
      .catch((err) => {
        if (activ) setEroare(err.message)
      })
    return () => {
      activ = false
    }
  }, [prag, tara, versiune])

  return (
    <div className="box panou-statistici">
      <h3>Statistici</h3>

      <div className="panou-filtre">
        <span>Cel puțin</span>
        <input
          type="number"
          value={prag}
          onChange={(e) => setPrag(Number(e.target.value))}
          min="1"
          className="panou-prag"
        />
        <span>zile, din</span>
        <input
          type="text"
          value={tara}
          onChange={(e) => setTara(e.target.value)}
          placeholder="toate țările"
          className="panou-tara"
        />
      </div>

      {eroare ? (
        <p className="eroare-camp">Statisticile nu se pot încărca: {eroare}</p>
      ) : cifre === null ? (
        <p>Se încarcă...</p>
      ) : (
        <ul>
          <li>Destinații: {cifre.destinatii}</li>
          <li>Total zile: {cifre.zile}</li>
          <li>Media: {cifre.medie.toLocaleString('ro-RO')} zile</li>
        </ul>
      )}
    </div>
  )
}
