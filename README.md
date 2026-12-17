# Pret Materiel

API de gestion du pret de materiel informatique (portables, videoprojecteurs, cables...).

## Installation

1. Installer Node 14
2. Lancer `npm install`
3. Lancer la base : `docker-compose up`
4. Lancer le serveur : `npm run dev`
5. L'API ecoute sur http://localhost:3000

## Tests

```
npm test
```

## Routes

- GET /health
- GET /api/equipment
- GET /api/equipment/:id
- POST /api/equipment
- DELETE /api/equipment/:id
- GET /api/loans
- POST /api/loans
- POST /api/loans/:id/return

## Contact

Demander a Kevin (il est parti en septembre).
