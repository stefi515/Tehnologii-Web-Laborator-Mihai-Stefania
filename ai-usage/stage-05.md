## Instrumente - Claude (Anthropic)
## Cerințe cheie
- ### 1. Am întrebat: Să mă ajute cu laboratorul 5 pornind de la proiectul meu de la laboratorul 4: backendul cu Express și MariaDB și fișa de laborator.
- Am primit: Codul serverului din `app/server` și modificările din interfață (adresa API-ului, panoul de statistici calculat pe server, ștergerea pe server), plus o fișă precompletată.
- Modificat sau respins: Am rulat proiectul pe laptopul meu și am făcut toate capturile din fișă. Unde rezultatele mele au ieșit altfel (raportul de la injecție, ordinea din jurnal, EXPLAIN și duratele de la index), am trecut în fișă valorile mele. În rest am păstrat valorile din fișa primită.

- ### 2. Am întrebat: De ce nu pornea proiectul și cum rulez pașii în VS Code.
- Am primit: Explicații pentru erorile pe care le-am întâlnit: calea greșită la `cd` (folder cu spații în nume), portul 3306 ocupat de containerul altui proiect, descărcarea întreruptă a imaginii (`unexpected EOF`), ghilimelele stricate la `curl` în PowerShell și filtrul Fetch/XHR care ascundea cererea deschisă direct în tab.
- Modificat sau respins: Am oprit containerul celuilalt proiect, am rulat `curl` din Git Bash și interogările din terminalul MariaDB, pentru că DataGrip nu era instalat.

## Ce am învățat / ce nu a funcționat
Prima pornire a containerului a durat mult, iar descărcarea imaginii s-a întrerupt; a mers după ce am rulat din nou `docker compose up -d`. Am învățat că două containere nu pot folosi același port, că la o eroare CORS serverul răspunde totuși 200, dar browserul nu dă răspunsul paginii, și că fără Disable cache cererile GET apar cu 304 din cauza ETag. La index am văzut că durata scade doar de vreo 5 ori, deși numărul de rânduri citite scade de 200 000 de ori, pentru că restul cererii (HTTP, Express, JSON) costă la fel.
