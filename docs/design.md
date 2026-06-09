# Design — Site diététicien

## Identité visuelle

Le site doit inspirer confiance, bienveillance et professionnalisme. L'univers visuel s'aligne sur les codes du bien-être et de la santé.

| Élément | Choix | Justification |
|---|---|---|
| Palette principale | Vert sauge `#7A9E7E` + blanc `#FAFAFA` | Naturel, apaisant, santé |
| Couleur d'accent | Terracotta `#C17853` | Chaleur, humanité |
| Couleur texte | Anthracite `#2D2D2D` | Lisibilité sans agressivité du noir pur |
| Typographie titres | Playfair Display (serif) | Élégance, autorité professionnelle |
| Typographie corps | Inter (sans-serif) | Lisibilité, modernité |
| Border-radius | 8px (éléments), 16px (cartes) | Douceur sans excès |
| Ombres | Légères (`box-shadow: 0 2px 8px rgba(0,0,0,0.08)`) | Profondeur subtile |

---

## Pages publiques

### Page d'accueil `/`

Sections dans l'ordre de lecture :
1. **Hero** : photo du praticien, accroche courte, bouton "Prendre rendez-vous"
2. **Présentation rapide** : 3 cartes (Expertise / Approche / Bienveillance)
3. **Types de consultations** : liste avec tarifs et durées
4. **Derniers articles du blog** : 3 articles en grille
5. **Témoignages patients** (optionnel v1)
6. **CTA final** : "Réservez votre première consultation"
7. **Footer** : liens, réseaux sociaux, mentions légales, RGPD

### Page Blog `/blog`

- Grille de cartes articles (2 colonnes desktop, 1 colonne mobile)
- Chaque carte : image de couverture, titre, date, tags, extrait (150 caractères)
- Filtres par tag en haut de page
- Pagination (10 articles par page)

### Page Article `/blog/[slug]`

- Image de couverture pleine largeur
- Titre, date de publication, tags
- Contenu HTML riche centré (max-width 720px)
- Bloc "À propos de l'auteur" en bas
- Boutons de partage social

### Page Réservation `/reservation`

Étapes sous forme de stepper :
1. **Choix du type de consultation** (cartes cliquables)
2. **Choix du créneau** (calendrier mensuel + liste des horaires disponibles)
3. **Coordonnées** (formulaire de connexion / création de compte)
4. **Récapitulatif + Paiement** (résumé + bouton Stripe)
5. **Confirmation** (écran de succès avec récapitulatif et lien Zoom)

---

## Dashboard admin `/admin`

Accessible uniquement après connexion avec le compte admin. Layout avec sidebar fixe à gauche.

### Sidebar
```
Logo / Nom du praticien
─────────────────────
📊 Tableau de bord
📝 Articles
📅 Disponibilités
🗓  Réservations
🧾 Factures
⚙️  Paramètres
─────────────────────
🚪 Déconnexion
```

### Tableau de bord `/admin`

Widgets :
- Réservations du jour (liste)
- Revenus du mois (montant TTC)
- Prochaine disponibilité ouverte
- Derniers articles publiés

### Gestion des articles `/admin/articles`

- Tableau liste : titre, statut, date de publication, actions (éditer, supprimer)
- Bouton "Nouvel article"
- Éditeur : titre, slug (auto-généré), éditeur WYSIWYG (TipTap ou Quill), upload image de couverture, sélection tags, statut (brouillon / publier maintenant / programmer)
- À la publication : aperçu du post qui sera envoyé sur les réseaux sociaux (texte + image), confirmation avant envoi

### Gestion des disponibilités `/admin/disponibilites`

- Vue agenda hebdomadaire (lun–ven par défaut)
- Clic sur un créneau pour l'activer/désactiver
- Formulaire pour créneaux récurrents (jour, heure début, heure fin)
- Formulaire pour bloquer une période (date début – date fin, motif)

### Gestion des réservations `/admin/reservations`

- Onglets : À venir / Passées / Annulées
- Chaque ligne : patient, type, date/heure, montant, statut, actions
- Actions : Confirmer, Annuler, Voir détail, Télécharger facture
- Filtre par période (date début – date fin)

### Gestion des factures `/admin/factures`

- Tableau : numéro, patient, date, montant TTC, lien PDF
- Filtre par mois / année
- Export CSV du listing

---

## Wireframes simplifiés

### Page d'accueil (mobile)
```
┌─────────────────────────┐
│  [Logo]    [Menu ≡]     │
├─────────────────────────┤
│                         │
│   [Photo praticien]     │
│                         │
│  "Mangez mieux,         │
│   vivez mieux."         │
│                         │
│  [Prendre RDV →]        │
├─────────────────────────┤
│  ┌──────────────────┐   │
│  │   Expertise      │   │
│  └──────────────────┘   │
│  ┌──────────────────┐   │
│  │   Approche       │   │
│  └──────────────────┘   │
│  ┌──────────────────┐   │
│  │   Bienveillance  │   │
│  └──────────────────┘   │
├─────────────────────────┤
│  Derniers articles      │
│  ┌──────────────────┐   │
│  │ [Image]          │   │
│  │ Titre article    │   │
│  │ 12 juin 2025     │   │
│  └──────────────────┘   │
│         …               │
└─────────────────────────┘
```

### Éditeur d'article (desktop)
```
┌────────────────────────────────────────────────────────┐
│  ← Retour   Nouvel article              [Brouillon ▾]  │
├────────────────────────────────────────────┬───────────┤
│                                            │ Paramètres│
│  [Titre de l'article]                      │           │
│                                            │ Tags :    │
│  ┌─────────────────────────────────────┐  │ [_______] │
│  │  B  I  U  — Liste  Lien  Image      │  │           │
│  ├─────────────────────────────────────┤  │ Statut :  │
│  │                                     │  │ ○ Brouill │
│  │  Contenu de l'article…              │  │ ● Publier │
│  │                                     │  │ ○ Prog.   │
│  │                                     │  │           │
│  └─────────────────────────────────────┘  │ [Publier] │
│                                            │           │
│  Image de couverture :                     │           │
│  [     Glissez une image ici      ]        │           │
└────────────────────────────────────────────┴───────────┘
```

---

## États et messages utilisateur

| Situation | Message affiché |
|---|---|
| Créneau indisponible | "Ce créneau vient d'être réservé. Choisissez un autre horaire." |
| Paiement échoué | "Le paiement n'a pas abouti. Vérifiez vos informations ou réessayez." |
| Réservation confirmée | "Votre rendez-vous est confirmé ! Un e-mail de confirmation vous a été envoyé." |
| Article publié | "Article publié et posté sur Instagram, Facebook et LinkedIn." |
| Erreur réseaux sociaux | "Article publié, mais l'envoi sur Instagram a échoué. Réessayer manuellement ?" |
| Annulation < 48 h | "Ce rendez-vous est dans moins de 48 h et ne peut plus être annulé en ligne. Contactez le praticien directement." |

---

## Responsive — Points de rupture

| Breakpoint | Largeur | Usage |
|---|---|---|
| Mobile | < 640 px | 1 colonne, navigation en menu hamburger |
| Tablette | 640 – 1024 px | 2 colonnes pour la grille blog |
| Desktop | > 1024 px | Layout complet, sidebar admin visible |
