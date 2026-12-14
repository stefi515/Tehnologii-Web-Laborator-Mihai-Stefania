import { useState } from 'react'

export default function FormularDestinatie({ onAdd, seTrimite }) {
  // Ex 2a: Valorile ținute într-un singur obiect
  const [valori, setValori] = useState({ oras: '', tara: '', zile: '' })
  const [erori, setErori] = useState({})

  // Un singur onChange pentru toate câmpurile folosind atributul 'name'
  function handleChange(event) {
    const { name, value } = event.target
    setValori((curent) => ({ ...curent, [name]: value }))
  }

  // Ex 2b: Funcția de validare
  function valideaza(val) {
    const msj = {}
    
    if (val.oras.trim().length < 2) {
      msj.oras = 'Orașul are cel puțin două caractere.'
    }
    
    if (val.tara.trim() === '') {
      msj.tara = 'Țara este obligatorie.'
    }
    
    const nrZile = Number(val.zile)
    if (val.zile === '' || Number.isNaN(nrZile) || nrZile < 1 || nrZile > 30) {
      msj.zile = 'Numărul de zile este între 1 și 30.'
    }
    
    return msj
  }

  function handleSubmit(event) {
    event.preventDefault() // Oprește reîncărcarea automată a paginii
    
    // Ex 2c: Validarea și afișarea mesajelor
    const msjNoi = valideaza(valori)
    setErori(msjNoi)

    // Dacă obiectul msjNoi are măcar o cheie, înseamnă că există o eroare
    if (Object.keys(msjNoi).length > 0) {
      return // Oprim trimiterea către server
    }

    // Dacă datele sunt corecte, le trimitem mai departe
    onAdd({
      oras: valori.oras.trim(),
      tara: valori.tara.trim(),
      zile: Number(valori.zile),
      vizitat: false, // O destinație nouă este mereu nevizitată la început
    })
    
    // Golim formularul după o trimitere cu succes
    setValori({ oras: '', tara: '', zile: '' })
    setErori({})
  }

  return (
    <form className="formular" onSubmit={handleSubmit} noValidate>
      {/* Fiecare input este învelit cu un div "camp" */}
      <div className="camp">
        <input
          name="oras"
          placeholder="Oraș"
          value={valori.oras}
          onChange={handleChange}
          className={erori.oras ? 'invalid' : ''}
        />
        {erori.oras && <p className="eroare-camp">{erori.oras}</p>}
      </div>
      
      <div className="camp">
        <input
          name="tara"
          placeholder="Țară"
          value={valori.tara}
          onChange={handleChange}
          className={erori.tara ? 'invalid' : ''}
        />
        {erori.tara && <p className="eroare-camp">{erori.tara}</p>}
      </div>
      
      <div className="camp">
        <input
          type="number"
          name="zile"
          placeholder="Zile"
          value={valori.zile}
          onChange={handleChange}
          className={erori.zile ? 'invalid' : ''}
        />
        {erori.zile && <p className="eroare-camp">{erori.zile}</p>}
      </div>
      
      {/* Butonul de trimitere își schimbă starea cât timp datele pleacă spre server */}
      <button type="submit" disabled={seTrimite}>
        {seTrimite ? 'Se trimite...' : 'Adaugă'}
      </button>
    </form>
  )
}