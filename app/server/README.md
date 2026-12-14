# City Explorer · backend (Laboratorul 5)

Pornire, din directorul `server`:

```
cp .env.example .env      # pe Windows: copy .env.example .env
docker compose up -d      # MariaDB, cu baza city_explorer
npm install
npm run dev               # API pe http://localhost:3000
```

Interfața pornește separat, cu `npm run dev` în directorul `app`.

| Rută | Ce face |
|---|---|
| `GET /api/destinatii` | toate destinațiile, cu `id` șir și `vizitat` logic |
| `GET /api/destinatii/caut?oras=` | căutare exactă după oraș (exercițiul 5) |
| `POST /api/destinatii` | adaugă; 201 sau 400 |
| `PATCH /api/destinatii/:id` | schimbă `vizitat`; 200 sau 404 |
| `DELETE /api/destinatii/:id` | șterge; 204 sau 404 |
| `GET /api/statistici?prag=&tara=` | cifrele panoului, calculate în SQL |
| `GET /api/jurnal/raport?metoda=` | cele mai cerute adrese din jurnal |
