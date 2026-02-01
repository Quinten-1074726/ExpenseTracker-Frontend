# ExpenseTracker Frontend

Dit is de frontend van de **ExpenseTracker** applicatie.  
De frontend is gebouwd met **React** en **Vite** en communiceert met de ExpenseTracker backend via een REST API.

De applicatie biedt een overzichtelijk dashboard waarin gebruikers hun expenses kunnen bekijken, toevoegen, bewerken en verwijderen.

## Functionaliteit

De frontend ondersteunt de volgende functionaliteiten:

- Overzicht van alle expenses
- Detailweergave per expense (met eigen URL)
- Aanmaken van nieuwe expenses
- Bewerken van bestaande expenses
- Verwijderen van expenses
- Automatisch bijwerken van het overzicht na wijzigingen
- Pagination
- Authenticatie via login met JWT
- Beveiligde routes (alleen toegankelijk na inloggen)

## Mappenstructuur
src/
├── assets/ # Afbeeldingen en iconen
├── components/ # Herbruikbare componenten
│ ├── ExpenseList.jsx
│ ├── ExpenseItem.jsx
│ └── ProtectedRoute.jsx
├── pages/ # Pagina's (routes)
│ ├── ExpensesPage.jsx
│ ├── ExpenseDetailPage.jsx
│ ├── ExpenseFormPage.jsx
│ └── LoginPage.jsx
├── services/ # API- en auth-logica
│ ├── expenseApi.js
│ ├── authApi.js
│ └── authStorage.js
├── App.jsx # Layout en navigatie
├── main.jsx # Router configuratie
└── index.css # Styling


### Toelichting

- **components/**  
  Bevat herbruikbare UI-componenten zoals de expense lijst en route-beveiliging.

- **pages/**  
  Elke pagina heeft een eigen component en bijbehorende route.

- **services/**  
  Bevat alle logica voor communicatie met de backend en het opslaan van de JWT.

- **ProtectedRoute.jsx**  
  Zorgt ervoor dat pagina’s alleen toegankelijk zijn wanneer de gebruiker is ingelogd.

## Authenticatie

- Gebruikers loggen in via een loginpagina.
- Bij succesvol inloggen wordt een JWT opgeslagen in `localStorage`.
- Zonder geldige JWT wordt de gebruiker automatisch doorgestuurd naar `/login`.
- Bij uitloggen wordt de token verwijderd en wordt toegang geblokkeerd.

## Routing

Elke expense heeft een eigen URL, bijvoorbeeld:
/expenses/65a123abc456

Hierdoor is het mogelijk om direct via de URL naar een specifieke expense te navigeren.

## Communicatie met de backend

De frontend communiceert met de backend via `fetch`:

- `expenseApi.js` – alle CRUD-operaties voor expenses
- `authApi.js` – login en tokenvalidatie
- `authStorage.js` – opslaan en verwijderen van JWT

## Installatie & starten

1. Installeer dependencies:
```bash
npm install
```
2. Start de development server:
```bash
npm run dev
```
3. De applicatie is daarna beschikbaar op:
http://localhost:5173


