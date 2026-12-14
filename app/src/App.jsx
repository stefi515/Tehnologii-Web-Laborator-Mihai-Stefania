import { useState, useEffect } from 'react'
import { getNevizitate, totalZile, stergeDestinatie } from './utils/destinatii.js'
import Rezumat from './components/Rezumat.jsx'
import FormularDestinatie from './components/FormularDestinatie.jsx'
import ListaDestinatii from './components/ListaDestinatii.jsx'
import Cautare from './components/Cautare.jsx'
import PanouStatistici from './components/PanouStatistici.jsx'
import { getDestinatii, patchVizitat, postDestinatie, deleteDestinatie } from './api/destinatii.js'
import './App.css'

export default function App() {
  const [destinatii, setDestinatii] = useState([])
  const [incarcare, setIncarcare] = useState(true)
  const [eroare, setEroare] = useState(null)
  const [seTrimite, setSeTrimite] = useState(false)
  const [cautareText, setCautareText] = useState('')

  // Exercițiul 1b: Încărcarea la pornire
  useEffect(() => {
    async function incarca() {
      try {
        const date = await getDestinatii()
        setDestinatii(date)
      } catch (err) {
        setEroare(err.message)
      } finally {
        setIncarcare(false)
      }
    }
    incarca()
  }, [])

  const total = destinatii.length
  const nevizitate = getNevizitate(destinatii).length
  const zile = totalZile(getNevizitate(destinatii))
  
  // Exercițiul 1c: Marcarea pe server
  async function handleToggle(id) {
    const gasit = destinatii.find((d) => d.id === id)
    if (!gasit) return
    try {
      const salvata = await patchVizitat(id, !gasit.vizitat)
      setDestinatii((curent) => curent.map((d) => (d.id === id ? salvata : d)))
    } catch (err) {
      console.error(err)
    }
  }

  // Trimiterea datelor spre server din Formular
  async function handleAdd(destinatieNoua) {
    setSeTrimite(true)
    try {
      const salvata = await postDestinatie(destinatieNoua)
      setDestinatii((curent) => [...curent, salvata])
    } catch (err) {
      console.error(err)
    } finally {
      setSeTrimite(false)
    }
  }

  // Laboratorul 5: stergerea se face si pe server, ca sa nu reapara la reincarcare
  async function handleDelete(id) {
    try {
      await deleteDestinatie(id)
      setDestinatii((curent) => stergeDestinatie(curent, id))
    } catch (err) {
      console.error(err)
    }
  }

  // Exercițiul 3b: Filtrarea
  const textFiltru = cautareText.trim().toLowerCase()
  const afisate = destinatii.filter(
    (d) =>
      d.oras.toLowerCase().includes(textFiltru) ||
      d.tara.toLowerCase().includes(textFiltru)
  )

  // Stările de încărcare și eroare
  if (incarcare) return <p className="stare">Se încarcă destinațiile...</p>
  if (eroare) return <p className="stare eroare">Nu am putut încărca datele: {eroare}</p>

  return (
    <main>
      <h1>City Explorer</h1>
      <Rezumat total={total} nevizitate={nevizitate} zile={zile} />
      
      <FormularDestinatie onAdd={handleAdd} seTrimite={seTrimite} />
      
      <Cautare valoare={cautareText} onChange={setCautareText} />

      {/* Laboratorul 5: cifrele panoului vin de la server, calculate în SQL */}
      <PanouStatistici versiune={destinatii.length} />
      
      {/* Exercițiul 3c: Lista goală */}
      {destinatii.length === 0 ? (
        <p className="gol">Nu există nicio destinație. Adaugă prima din formular.</p>
      ) : afisate.length === 0 ? (
        <p className="gol">Niciun rezultat pentru „{cautareText}”.</p>
      ) : (
        <ListaDestinatii 
          destinatii={afisate} 
          onToggle={handleToggle} 
          onDelete={handleDelete} 
        />
      )}
    </main>
  )
}