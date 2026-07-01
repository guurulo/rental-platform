# RENTAL PLATFORM - Projektni Status

## TEHNOLOGIJE
- Backend: Express.js + TypeScript (CommonJS)
- Baza: Supabase (PostgreSQL)
- Paket menadzer: npm
- Editor: Cursor (free verzija)
- Hosting: GitHub (guurulo/rental-platform)
- OS: Windows 10, PowerShell

## STRUKTURA PROJEKTA
rental-platform/
├── .cursor/rules/
│   ├── general.mdc
│   └── security.mdc
├── src/
│   ├── index.ts
│   ├── app.ts
│   ├── test-db.ts
│   ├── test-simple.ts
│   ├── config/
│   │   ├── env.ts
│   │   └── database.ts
│   ├── controllers/
│   │   ├── auth.controller.ts
│   │   └── listing.controller.ts
│   ├── middleware/
│   │   ├── auth.ts
│   │   ├── errorHandler.ts
│   │   ├── rateLimit.ts
│   │   └── validate.ts
│   ├── routes/
│   │   ├── index.ts
│   │   ├── auth.routes.ts
│   │   └── listing.routes.ts
│   ├── schemas/
│   │   ├── auth.schema.ts
│   │   └── listing.schema.ts
│   └── utils/
│       └── errors.ts
├── .env
├── .env.example
├── .gitignore
├── package.json
├── tsconfig.json
└── PROJECT_STATUS.md

## ENV VARIJABLE (7 kljuceva)
- PORT=3000
- NODE_ENV=development
- JWT_SECRET=... (min 32 karaktera)
- JWT_REFRESH_SECRET=... (min 32 karaktera)
- SUPABASE_URL=https://digrnlthotesobhfjfmt.supabase.co
- SUPABASE_ANON_KEY=eyJ...
- SUPABASE_SERVICE_KEY=eyJ... (219 karaktera)

## BAZA PODATAKA (Supabase)
Tabele (RLS trenutno iskljucen):
- users: id(UUID), email, password_hash, first_name, last_name, phone, avatar_url, is_verified, role(user/admin), created_at, updated_at
- categories: id(UUID), name_sr, name_en, slug, created_at
- listings: id(UUID), user_id(FK), category_id(FK), title, description, price_per_day, price_per_week, deposit_amount, location, condition, is_available, image_urls[], created_at, updated_at

## API RUTE
- GET  /api/v1/health          → RADI
- POST /api/v1/auth/register   → 501 skeleton
- POST /api/v1/auth/login      → 501 skeleton
- POST /api/v1/auth/refresh    → 501 skeleton
- POST /api/v1/auth/logout     → 501 skeleton
- GET  /api/v1/listings        → 501 skeleton
- GET  /api/v1/listings/:id    → 501 skeleton
- POST /api/v1/listings        → 501 skeleton
- PATCH /api/v1/listings/:id   → 501 skeleton
- DELETE /api/v1/listings/:id  → 501 skeleton

## ZAVRSENO
- Cursor pravila (.cursor/rules)
- Node.js v24.16.0 + npm 11.13.0
- PowerShell ExecutionPolicy (RemoteSigned)
- 114+ paketa, 0 vulnerabilities
- Kompletna TypeScript struktura
- Express server na portu 3000
- Health endpoint radi (srpski)
- Error handler (srpski)
- Supabase projekat (EU West - Frankfurt)
- 3 tabele kreirane
- Konekcija POTVRDJENA (Status 200)
- RLS iskljucen (vrati kasnije)
- Sve na GitHub (guurulo/rental-platform, main)

## SLEDECE
1. Implementacija auth.controller.ts - register
2. Implementacija auth.controller.ts - login
3. Implementacija auth.controller.ts - refresh token
4. Implementacija auth.middleware.ts
5. Implementacija listing.controller.ts - CRUD
6. Vracanje RLS pravila
7. Frontend (Next.js)

## VAZNE NAPOMENE
- PowerShell ne podrzava && (koristi ; ili odvojene komande)
- PowerShell ne podrzava -Append kod Set-Content (koristi Add-Content)
- PowerShell Out-File @" "@ sintaksa radi za multiline fajlove
- Ctrl+N u Cursoru otvara novi Agent, ne novi fajl
- Desni klik u Cursor Exploreru nekad ne radi
- npm run dev koristi tsx watch
- Test baze: npx tsx -r dotenv/config src/test-simple.ts
- Supabase Data API mora biti ukljucen
- service_role kljuc za backend, anon kljuc za frontend
