# TimeOn API Implementatie Notes

## API Configuratie

**Base URL**: `https://api.timeon.nl`

## Authenticatie

TimeOn gebruikt een **two-step authenticatie** systeem:

### Stap 1: Access Token verkrijgen

```http
POST https://api.timeon.nl/token?grant_type=apitoken&token=<JOUW_API_KEY>
```

**Response:**
```json
{
  "access_token": "eyJhbGc...",
  "expires_in": 14400,
  "refresh_token": null
}
```

- Token is 4 uur geldig (14400 seconden)
- Gebruik deze access_token in alle volgende requests

### Stap 2: API calls met Access Token

```http
GET https://api.timeon.nl/api/v1/[endpoint]
Authorization: Bearer <access_token>
```

## Implementatie Status

### Wat werkt:
- ✅ Token authenticatie systeem
- ✅ Automatische token refresh
- ✅ API verbinding met TimeOn
- ✅ Error handling
- ✅ Test endpoint: `/api/timeon/test`

### Wat nog geconfigureerd moet worden:

De exacte endpoints voor uren, medewerkers en projecten moeten nog worden geverifieerd in de TimeOn API documentatie. De huidige implementatie gebruikt:

```javascript
// Huidige endpoints (te verifiëren):
GET /api/v1/hours?company_id=X&start_date=Y&end_date=Z
GET /api/v1/employees?company_id=X
GET /api/v1/projects?company_id=X
```

## Volgende stappen:

1. **API Key toevoegen** aan `backend/.env`:
   ```env
   TIMEON_API_KEY=jouw_api_key_hier
   TIMEON_COMPANY_ID=jouw_company_id_hier
   ```

2. **API Key aanmaken in TimeOn**:
   - Log in op TimeOn
   - Ga naar Beheer > API sleutel
   - Maak een nieuwe API key aan
   - Kopieer de key naar .env

3. **Endpoints verifiëren**:
   - Bekijk de volledige documentatie op: https://api.timeon.nl/docs/index.html
   - Pas de endpoints aan in [backend/src/services/timeOnService.js](backend/src/services/timeOnService.js) indien nodig

4. **Testen**:
   ```bash
   # Test verbinding
   curl http://localhost:3000/api/timeon/test

   # Test uren ophalen
   curl http://localhost:3000/api/timeon/hours
   ```

## Foutmeldingen

| Error Code | Betekenis | Oplossing |
|------------|-----------|-----------|
| 400 | Bad Request | Check API key formaat |
| 401 | Unauthorized | API key is niet geldig |
| 404 | Not Found | Endpoint bestaat niet |
| 403 | Forbidden | Geen toegang tot resource |

## Huidige Status (25 oktober 2025)

- Backend draait op: http://localhost:3000
- Frontend draait op: http://localhost:5174
- TimeOn API is bereikbaar en reageert
- Waiting for credentials om verder te testen
