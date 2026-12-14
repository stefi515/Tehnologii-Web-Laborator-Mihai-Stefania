// Exercitiul 4b. Raportul jurnalului: cele mai cerute adrese.
// Montat in index.js cu app.use('/api/jurnal', ...), deci '/raport' raspunde la /api/jurnal/raport.
import { Router } from 'express'
import { pool } from '../db.js'

const router = Router()

router.get('/raport', async (req, res) => {
  const metoda = req.query.metoda ?? ''

  let sql = `SELECT metoda, cale, COUNT(*) AS cereri, ROUND(AVG(durata_ms), 1) AS medie_ms
             FROM jurnal`
  const valori = []

  if (metoda !== '') {
    // Varianta corecta: valoarea se trimite separat, in locul semnului ?.
    sql += ' WHERE metoda = ?'
    valori.push(metoda)
 
    // Varianta vulnerabila, folosita DOAR pentru punctul 4 al fisei (exercitiul 4c).
    // Valoarea este lipita in textul interogarii; NU se foloseste:
    // sql += ` WHERE metoda = '${metoda}'`
  }

  sql += ' GROUP BY metoda, cale ORDER BY cereri DESC, metoda, cale LIMIT 10'

  const [randuri] = await pool.query(sql, valori)

  // COUNT si AVG se convertesc la numar: AVG soseste in JavaScript ca sir (figura 5).
  res.json(
    randuri.map((r) => ({
      metoda: r.metoda,
      cale: r.cale,
      cereri: Number(r.cereri),
      medie_ms: Number(r.medie_ms),
    })),
  )
})

export default router
