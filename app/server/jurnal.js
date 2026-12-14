// Exercitiul 4a. Middleware care scrie fiecare cerere terminata in tabela jurnal.
import { pool } from './db.js'

export function jurnal(req, res, next) {
  const inceput = process.hrtime.bigint()
  // Calea se retine aici, inainte de next(): req.path se schimba in interiorul
  // unui router montat cu app.use si, citit in finish, ar da "/".
  const cale = req.originalUrl.slice(0, 255)
  const metoda = req.method

  // Codul de stare si durata se cunosc abia dupa ce raspunsul a plecat.
  res.on('finish', async () => {
    const durata = Number(process.hrtime.bigint() - inceput) / 1e6
    try {
      await pool.query(
        'INSERT INTO jurnal (metoda, cale, status, durata_ms) VALUES (?, ?, ?, ?)',
        [metoda, cale, res.statusCode, Math.round(durata)],
      )
    } catch (err) {
      // Raspunsul a plecat deja, deci eroarea nu mai poate deveni raspuns,
      // iar Express nu o mai prinde. Fara try/catch, procesul s-ar opri.
      console.error('Jurnal: nu am putut scrie randul:', err.message)
    }
  })

  next()
}
