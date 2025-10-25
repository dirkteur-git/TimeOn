# Boostix Uren Dashboard

Een volledig dashboard voor het visualiseren van uren uit TimeOn en activiteiten uit Jira. Gebouwd met Node.js/Express backend en Vue.js frontend.

## Overzicht

Dit dashboard haalt automatisch gegevens op uit:
- **TimeOn API**: Uren, medewerkers en projecten
- **Jira API**: Issues en worklogs

Het toont een overzicht van de vorige week met grafieken en tabellen.

## Project Structuur

```
TimeOn/
├── backend/                # Node.js Express API
│   ├── src/
│   │   ├── config/        # Configuratie bestanden
│   │   ├── services/      # TimeOn en Jira API services
│   │   ├── routes/        # API routes
│   │   ├── controllers/   # Request handlers
│   │   └── server.js      # Entry point
│   └── package.json
│
├── frontend/              # Vue.js dashboard
│   ├── src/
│   │   ├── components/    # Vue componenten
│   │   ├── views/         # Pagina views
│   │   ├── services/      # API client
│   │   ├── assets/        # CSS en afbeeldingen
│   │   ├── App.vue        # Hoofd component
│   │   └── main.js        # Entry point
│   ├── index.html
│   ├── vite.config.js
│   └── package.json
│
├── .env.example           # Voorbeeld environment variabelen
└── README.md
```

## Installatie

### Vereisten

- Node.js (versie 18 of hoger)
- npm of yarn
- TimeOn API credentials
- Jira API credentials

### Stap 1: Environment variabelen instellen

1. Kopieer [.env.example](.env.example) naar `backend/.env`:
   ```bash
   cp .env.example backend/.env
   ```

2. Vul je credentials in:
   ```env
   # Server configuratie
   PORT=3000

   # TimeOn API configuratie
   TIMEON_API_URL=https://api.timeon.nl
   TIMEON_API_KEY=jouw_timeon_api_key
   TIMEON_COMPANY_ID=jouw_company_id

   # Jira API configuratie
   JIRA_HOST=https://jouw-domein.atlassian.net
   JIRA_EMAIL=jouw-email@example.com
   JIRA_API_TOKEN=jouw_jira_api_token
   JIRA_PROJECT_KEY=JOUW_PROJECT_KEY
   ```

### Stap 2: Backend installeren

```bash
cd backend
npm install
```

### Stap 3: Frontend installeren

```bash
cd frontend
npm install
```

## Gebruik

### Backend starten

In de `backend` directory:

```bash
# Development mode met auto-reload
npm run dev

# Production mode
npm start
```

De API draait op [http://localhost:3000](http://localhost:3000)

### Frontend starten

In de `frontend` directory:

```bash
# Development server
npm run dev
```

Het dashboard opent op [http://localhost:5173](http://localhost:5173)

### Production build

```bash
cd frontend
npm run build
```

De build bestanden komen in `frontend/dist/`

## API Endpoints

### Backend API

- `GET /api/health` - Health check
- `GET /api/dashboard/overview` - Volledig dashboard overzicht
- `GET /api/timeon/hours` - TimeOn uren van vorige week
- `GET /api/jira/issues` - Jira issues van vorige week
- `GET /api/jira/worklogs` - Jira worklogs van vorige week

### Voorbeeld response

```json
{
  "timestamp": "2025-10-25T10:00:00.000Z",
  "timeOn": {
    "hours": {
      "success": true,
      "data": [...],
      "period": {
        "start": "2025-10-14",
        "end": "2025-10-20"
      }
    },
    "employees": { "success": true, "data": [...] },
    "projects": { "success": true, "data": [...] }
  },
  "jira": {
    "issues": {
      "success": true,
      "data": { "issues": [...] },
      "period": {
        "start": "2025-10-14",
        "end": "2025-10-20"
      }
    }
  }
}
```

## Features

- Real-time data ophalen van TimeOn en Jira
- Overzicht van vorige week
- Statistieken cards met totalen
- Gedetailleerde tabellen met uren en issues
- Responsive design
- Automatische error handling
- Loading states

## Troubleshooting

### API credentials niet gevonden

Zorg dat het [.env](backend/.env) bestand bestaat in de `backend` directory en alle vereiste variabelen bevat.

### CORS errors

De backend heeft CORS ingeschakeld voor alle origins. Als je problemen hebt, check de browser console.

### TimeOn API errors

Controleer:
- API key is correct
- Company ID is correct
- API URL is correct (standaard: https://api.timeon.nl)

### Jira API errors

Controleer:
- Jira host is correct (formaat: https://your-domain.atlassian.net)
- Email en API token zijn correct
- Project key bestaat en je hebt toegang

## Development

### Backend structuur

- **[config/config.js](backend/src/config/config.js)**: Centraal configuratiepunt
- **[services/timeOnService.js](backend/src/services/timeOnService.js)**: TimeOn API integratie
- **[services/jiraService.js](backend/src/services/jiraService.js)**: Jira API integratie
- **[controllers/dashboardController.js](backend/src/controllers/dashboardController.js)**: Request handlers
- **[routes/api.js](backend/src/routes/api.js)**: Route definities
- **[server.js](backend/src/server.js)**: Express server setup

### Frontend structuur

- **[App.vue](frontend/src/App.vue)**: Hoofd dashboard component
- **[services/api.js](frontend/src/services/api.js)**: Axios API client
- **[assets/css/styles.css](frontend/src/assets/css/styles.css)**: Globale styling

## Volgende stappen

1. Voeg grafieken toe met Chart.js
2. Implementeer filtering op datum
3. Voeg export functionaliteit toe (CSV, PDF)
4. Implementeer gebruikersauthenticatie
5. Voeg caching toe voor betere performance
6. Maak custom date range selector
7. Voeg real-time updates toe
8. Implementeer dark mode

## License

ISC

## Contact

Voor vragen of support, neem contact op met het Boostix team.
