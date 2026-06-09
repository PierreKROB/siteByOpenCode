# Architecture technique — Site diététicien

## Vue d'ensemble

Application Next.js full-stack : le frontend (SSR/SSG) et le backend (API Routes `/api`) sont dans le même projet. Pas de serveur Express séparé. L'authentification admin est gérée par NextAuth.

```
                        Visiteur / Patient
                               │
                          HTTPS (visite)
                               │
                    ┌──────────▼──────────┐
                    │       Next.js        │
                    │  SSR / SSG           │◄──── Fetch data SSR
                    │  (App Router)        │
                    └──────┬──────┬────────┘
                           │      │
              Sitemap XML  │      │ Réserve créneau
              + Schema.org │      │ (formulaire intégré)
                           ▼      ▼
                      Google   ┌──────────────────┐
                      Search   │   API Routes     │
                               │  (Next.js /api)  │
                               └──┬──┬──┬──┬──────┘
                                  │  │  │  │
                    Prisma ORM ───┘  │  │  │
                                     │  │  │
              ┌──────────────────────┘  │  └──────────────────────┐
              │                         │                          │
              ▼                         ▼                          ▼
     PostgreSQL               Stripe                  Resend / Brevo
    (Neon/Railway)     (paiement + facture PDF)         (SMTP)
                                                  (confirm + rappel 24h)

                    API Routes ──► Instagram / Facebook / LinkedIn
                                   (OAuth — Graph API)
                                   Auto-post à la publication

     Dashboard Admin ──────────────────────────────► API Routes (CRUD)
     (/admin — NextAuth)  Route protégée
          │
          │ Upload images / PDF factures
          ▼
     Stockage médias
     (Scaleway S3)

                        Diététicien
             (publie actus, gère planning,
              émet factures, voit réservations)
```

---

## Stack technique

| Couche | Technologie | Rôle |
|---|---|---|
| Frontend + Backend | **Next.js 14** (App Router) | SSR/SSG pages publiques + API Routes `/api` |
| Styling | **Tailwind CSS** | Responsive, développement rapide |
| Auth admin | **NextAuth** | Session sécurisée pour le dashboard `/admin` |
| Base de données | **PostgreSQL** | Données relationnelles (RDV, factures, articles…) |
| Hébergement BDD | **Neon** ou **Railway** | PostgreSQL managé, serverless-friendly |
| ORM | **Prisma** | Schéma typé, migrations versionnées |
| Paiement | **Stripe** | Checkout + Webhooks, génération facture PDF |
| E-mails | **Resend** ou **Brevo** (SMTP) | Confirmations de RDV, rappels 24 h avant |
| Réseaux sociaux | **Instagram / Facebook / LinkedIn** (OAuth — Graph API) | Auto-post à la publication d'un article |
| Stockage fichiers | **Scaleway S3** | Images articles, PDF factures |
| SEO | **Sitemap XML + Schema.org** | Indexation Google Search |

---

## Modèle de données (schéma relationnel)

### Table `users`
```
users
─────────────────────────────
id             UUID PK
email          VARCHAR(255) UNIQUE NOT NULL
password_hash  VARCHAR(255) NOT NULL
role           ENUM('patient', 'admin') DEFAULT 'patient'
first_name     VARCHAR(100)
last_name      VARCHAR(100)
phone          VARCHAR(20)
address        TEXT
created_at     TIMESTAMP DEFAULT NOW()
```

### Table `articles`
```
articles
─────────────────────────────
id             UUID PK
title          VARCHAR(255) NOT NULL
slug           VARCHAR(255) UNIQUE NOT NULL
content        TEXT NOT NULL          -- HTML riche (WYSIWYG)
cover_url      VARCHAR(500)           -- URL Scaleway S3
status         ENUM('draft','published','scheduled')
published_at   TIMESTAMP
scheduled_at   TIMESTAMP
author_id      UUID FK → users(id)
created_at     TIMESTAMP DEFAULT NOW()
updated_at     TIMESTAMP
```

### Table `tags`
```
tags
─────────────────────────────
id    UUID PK
name  VARCHAR(100) UNIQUE NOT NULL
```

### Table `article_tags` (jointure)
```
article_tags
─────────────────────────────
article_id  UUID FK → articles(id)
tag_id      UUID FK → tags(id)
PRIMARY KEY (article_id, tag_id)
```

### Table `social_posts`
```
social_posts
─────────────────────────────
id            UUID PK
article_id    UUID FK → articles(id)
platform      ENUM('instagram','facebook','linkedin')
status        ENUM('pending','sent','failed')
sent_at       TIMESTAMP
error_message TEXT
```

### Table `consultation_types`
```
consultation_types
─────────────────────────────
id            UUID PK
name          VARCHAR(255) NOT NULL  -- ex : "Première consultation"
duration_min  INTEGER NOT NULL       -- en minutes
price_cents   INTEGER NOT NULL       -- en centimes (ex : 7000 = 70 €)
description   TEXT
is_active     BOOLEAN DEFAULT TRUE
```

### Table `availability_slots`
```
availability_slots
─────────────────────────────
id          UUID PK
day_of_week SMALLINT               -- 0=lundi … 6=dimanche (récurrent)
date        DATE                   -- si ponctuel (NULL si récurrent)
start_time  TIME NOT NULL
end_time    TIME NOT NULL
is_blocked  BOOLEAN DEFAULT FALSE  -- pour bloquer un créneau ponctuel
```

### Table `bookings`
```
bookings
─────────────────────────────
id                   UUID PK
patient_id           UUID FK → users(id)
consultation_type_id UUID FK → consultation_types(id)
slot_date            DATE NOT NULL
slot_start           TIME NOT NULL
slot_end             TIME NOT NULL
status               ENUM('pending','confirmed','cancelled','completed')
zoom_link            VARCHAR(500)
stripe_payment_id    VARCHAR(255)
amount_paid_cents    INTEGER
reminder_sent        BOOLEAN DEFAULT FALSE
notes                TEXT
created_at           TIMESTAMP DEFAULT NOW()
```

### Table `invoices`
```
invoices
─────────────────────────────
id               UUID PK
invoice_number   VARCHAR(50) UNIQUE NOT NULL  -- séquentiel : FAC-2024-0001
booking_id       UUID FK → bookings(id)
patient_id       UUID FK → users(id)
issued_at        DATE NOT NULL
amount_ht_cents  INTEGER NOT NULL
vat_rate         NUMERIC(5,2) DEFAULT 0       -- 0 si TVA non applicable
amount_ttc_cents INTEGER NOT NULL
pdf_url          VARCHAR(500)                 -- URL Scaleway S3
created_at       TIMESTAMP DEFAULT NOW()
```

---

## Flux principaux

### Réservation + paiement
```
Patient remplit formulaire (Next.js)
  → POST /api/bookings  (booking status=pending)
  → Redirection Stripe Checkout
  → Stripe Webhook → POST /api/webhooks/stripe
    → booking status=confirmed
    → Génération facture PDF → upload Scaleway S3
    → E-mail confirmation (Resend/Brevo) → patient + diét.
```

### Publication article + réseaux sociaux
```
Admin publie article (Dashboard /admin)
  → PATCH /api/admin/articles/:id/publish
  → article status=published
  → Appels OAuth Graph API : Instagram / Facebook / LinkedIn
  → social_posts mis à jour (sent / failed)
  → Revalidation du cache Next.js (ISR)
```

### Rappel automatique 24 h avant RDV
```
Cron job quotidien (Vercel Cron ou Railway Scheduler)
  → GET /api/cron/reminders
    → Requête bookings où slot_date = demain AND reminder_sent = false
    → Envoi e-mail rappel (Resend/Brevo)
    → reminder_sent = true
```

---

## Sécurité

- Routes `/admin` et `/api/admin/*` protégées par **NextAuth** (session vérifiée côté serveur)
- Tokens Stripe vérifiés via signature webhook (`STRIPE_WEBHOOK_SECRET`)
- Tokens OAuth réseaux sociaux stockés en base (chiffrés), jamais exposés côté client
- Variables sensibles dans `.env.local`, jamais commitées
- En-têtes HTTP sécurisés via `next/headers` + config `next.config.js`
- Entrées utilisateur validées avec **Zod** avant toute insertion Prisma
