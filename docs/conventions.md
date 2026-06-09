# Conventions — Site diététicien

## Langue

- **Code** : anglais (variables, fonctions, noms de tables, colonnes)
- **Documentation / commentaires** : français
- **Interface utilisateur** : français

---

## Nommage

### Base de données

| Élément | Convention | Exemple |
|---|---|---|
| Tables | snake_case, pluriel | `consultation_types` |
| Colonnes | snake_case | `created_at`, `patient_id` |
| Clés primaires | toujours `id` (UUID) | `id UUID PK` |
| Clés étrangères | `<table_singulier>_id` | `booking_id`, `patient_id` |
| Clés de jointure | `article_tags`, `booking_tags` | snake_case, les deux tables |
| Index | `idx_<table>_<colonne>` | `idx_bookings_patient_id` |
| Contraintes unique | `uq_<table>_<colonne>` | `uq_users_email` |
| Enums | MAJUSCULES | `'draft'`, `'published'` |

### JavaScript / TypeScript

| Élément | Convention | Exemple |
|---|---|---|
| Variables / fonctions | camelCase | `getUserById`, `invoiceNumber` |
| Classes / types | PascalCase | `BookingService`, `InvoiceType` |
| Constantes globales | SCREAMING_SNAKE_CASE | `MAX_RETRY_COUNT` |
| Fichiers composants React | PascalCase | `BookingCalendar.tsx` |
| Fichiers utilitaires / routes | kebab-case | `booking-service.ts`, `auth-middleware.ts` |
| Variables d'environnement | SCREAMING_SNAKE_CASE | `STRIPE_SECRET_KEY` |

### API REST

| Méthode | Usage | Exemple |
|---|---|---|
| GET | Lecture | `GET /api/articles` |
| POST | Création | `POST /api/bookings` |
| PUT | Remplacement complet | `PUT /api/articles/:id` |
| PATCH | Modification partielle | `PATCH /api/bookings/:id/status` |
| DELETE | Suppression | `DELETE /api/articles/:id` |

- Toutes les routes sont préfixées par `/api`
- Les routes admin sont sous `/api/admin`
- Les ressources sont au pluriel : `/articles`, `/bookings`, `/users`
- Les réponses d'erreur suivent le format :
```json
{
  "error": {
    "code": "BOOKING_SLOT_UNAVAILABLE",
    "message": "Ce créneau n'est plus disponible."
  }
}
```

---

## Structure des dossiers

```
projet/
├── frontend/
│   ├── app/                  # Next.js App Router
│   │   ├── (public)/         # Pages publiques
│   │   │   ├── page.tsx      # Accueil
│   │   │   ├── blog/
│   │   │   └── reservation/
│   │   └── admin/            # Dashboard admin (protégé)
│   ├── components/
│   │   ├── ui/               # Composants génériques (Button, Input…)
│   │   └── features/         # Composants métier (BookingCalendar…)
│   └── lib/                  # Helpers, appels API, types partagés
│
├── backend/
│   ├── src/
│   │   ├── routes/           # Définition des routes Express
│   │   ├── controllers/      # Logique de traitement des requêtes
│   │   ├── services/         # Logique métier (BookingService…)
│   │   ├── middlewares/      # Auth, rate-limit, validation
│   │   ├── models/           # Types Prisma / interfaces TS
│   │   └── utils/            # Helpers (pdf, email, social…)
│   ├── prisma/
│   │   ├── schema.prisma     # Schéma de la base de données
│   │   └── migrations/       # Migrations versionnées
│   └── .env                  # Variables d'environnement (non commitées)
│
└── docs/                     # Documentation (ce dossier)
```

---

## Git

### Branches

| Branche | Rôle |
|---|---|
| `main` | Production — protégée, merge uniquement via PR |
| `develop` | Intégration continue |
| `feature/<nom>` | Nouvelle fonctionnalité |
| `fix/<nom>` | Correction de bug |
| `chore/<nom>` | Maintenance, deps, config |

### Messages de commit (Conventional Commits)

Format : `<type>(<scope>): <description courte en français>`

| Type | Usage |
|---|---|
| `feat` | Nouvelle fonctionnalité |
| `fix` | Correction de bug |
| `docs` | Documentation uniquement |
| `style` | Formatage (pas de changement logique) |
| `refactor` | Refactorisation sans changement de comportement |
| `test` | Ajout ou modification de tests |
| `chore` | Mise à jour deps, config CI |

Exemples :
```
feat(booking): ajout du paiement Stripe avant confirmation
fix(invoice): correction du numéro séquentiel en cas de concurrence
docs(architecture): ajout du schéma de base de données
chore(deps): mise à jour Prisma v5.8
```

---

## Variables d'environnement

Toutes les variables sont dans `.env` à la racine du backend. Un fichier `.env.example` (sans valeurs sensibles) est commité.

```
# Base de données
DATABASE_URL=postgresql://user:password@localhost:5432/dietitian_db

# Auth
JWT_SECRET=...
JWT_REFRESH_SECRET=...

# Stripe
STRIPE_SECRET_KEY=sk_live_...
STRIPE_WEBHOOK_SECRET=whsec_...

# E-mail
SMTP_HOST=...
SMTP_PORT=587
SMTP_USER=...
SMTP_PASS=...

# Réseaux sociaux
INSTAGRAM_ACCESS_TOKEN=...
FACEBOOK_PAGE_ACCESS_TOKEN=...
LINKEDIN_ACCESS_TOKEN=...

# Stockage fichiers
S3_BUCKET=...
S3_REGION=eu-west-3
AWS_ACCESS_KEY_ID=...
AWS_SECRET_ACCESS_KEY=...
```

---

## Formatage du code

- **Prettier** avec configuration par défaut (singleQuote: true, semi: false, printWidth: 100)
- **ESLint** avec règles Next.js + TypeScript strict
- Pas de `console.log` en production (règle ESLint `no-console`)
- Formatage automatique au commit via `husky` + `lint-staged`

---

## Tests

- Tests unitaires des services métier avec **Jest**
- Tests d'intégration des routes API avec **Supertest**
- Pas de mock base de données : utiliser une base PostgreSQL de test dédiée
- Convention de nommage : `<fichier>.test.ts` à côté du fichier testé
- Couverture minimale cible : 60 % sur les services métier

---

## Monétaire

- Tous les montants sont stockés en **centimes** (entier) en base de données
- La conversion en euros se fait uniquement à l'affichage : `price_cents / 100`
- Exemple : 70 € → `7000` en base
- Jamais de `float` pour les montants financiers
