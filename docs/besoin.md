# Cahier des besoins — Site vitrine diététicien

## Contexte

Site web pour un diététicien indépendant solo. L'objectif est de lui offrir une présence en ligne professionnelle, de permettre aux patients de réserver et payer une consultation, et de lui donner un back-office complet pour gérer son activité au quotidien.

---

## Acteurs

| Acteur | Description |
|---|---|
| **Visiteur** | Internaute anonyme qui consulte le site |
| **Patient** | Visiteur qui crée un compte pour réserver une consultation |
| **Diététicien (admin)** | Le seul administrateur, accès au dashboard |

---

## Besoins fonctionnels

### BF-01 — Site vitrine public

- Afficher une page d'accueil présentant le praticien (photo, biographie, spécialités)
- Afficher une page "Prestations" listant les types de consultations et leurs tarifs
- Afficher une page "Contact" avec formulaire de contact (envoi par e-mail)
- Afficher une page "À propos" / parcours du praticien
- Site responsive (mobile-first)

### BF-02 — Blog

- Lister les articles publiés par ordre chronologique décroissant
- Afficher le détail d'un article (titre, contenu riche, image de couverture, date, tags)
- Filtrer les articles par tag/catégorie
- Système de pagination

### BF-03 — Réservation en ligne

- Le patient crée un compte ou se connecte (e-mail + mot de passe)
- Afficher un calendrier des créneaux disponibles définis par le diététicien
- Le patient sélectionne un créneau et choisit un type de consultation
- Paiement en ligne sécurisé avant confirmation (Stripe)
- E-mail de confirmation envoyé au patient et au diététicien
- Annulation possible par le patient jusqu'à 48 h avant le rendez-vous

### BF-04 — Dashboard admin — Articles

- Créer, éditer, supprimer un article (éditeur WYSIWYG)
- Uploader une image de couverture
- Définir des tags/catégories
- Publier immédiatement ou programmer une publication future
- À la publication : auto-post sur Instagram, Facebook et LinkedIn via leurs APIs

### BF-05 — Dashboard admin — Disponibilités

- Définir des plages horaires récurrentes (ex : lundi 9h–12h)
- Bloquer des créneaux ponctuels (congés, absences)
- Visualisation type agenda hebdomadaire

### BF-06 — Dashboard admin — Réservations

- Liste des réservations (à venir / passées / annulées)
- Voir le détail d'une réservation (patient, créneau, type de consultation)
- Confirmer ou annuler manuellement une réservation
- Envoi d'un e-mail de rappel automatique 24 h avant le RDV

### BF-07 — Dashboard admin — Facturation

- Générer automatiquement une facture PDF à la fin de chaque consultation payée
- La facture est conforme à la législation française (voir section "Exigences légales")
- Téléchargement de la facture depuis le dashboard
- La facture est également envoyée par e-mail au patient

---

## Exigences légales — Factures françaises

Conformément à l'article 289 du CGI, chaque facture doit comporter :

- Numéro de facture unique et séquentiel
- Date d'émission
- Nom, adresse et SIRET du diététicien
- Numéro de TVA intracommunautaire (si applicable) ou mention "TVA non applicable — art. 293 B du CGI"
- Nom et adresse du patient
- Description de la prestation (type de consultation, date)
- Montant HT, taux de TVA, montant TTC
- Conditions de règlement / mention "Paiement reçu le…"

---

## Besoins non fonctionnels

| Identifiant | Exigence |
|---|---|
| BNF-01 | Temps de chargement page < 2 s (LCP) |
| BNF-02 | HTTPS obligatoire |
| BNF-03 | Données personnelles conformes RGPD (consentement cookies, droit à l'oubli) |
| BNF-04 | Mots de passe hashés (bcrypt) |
| BNF-05 | Paiements gérés côté Stripe, jamais de données carte en base |
| BNF-06 | Disponibilité cible 99,5 % |
| BNF-07 | Sauvegardes quotidiennes de la base de données |
| BNF-08 | Score Lighthouse accessibilité ≥ 80 |

---

## Hors périmètre (v1)

- Application mobile native
- Téléconsultation vidéo intégrée (Zoom link suffisant en v1)
- Multi-praticiens
- Espace patient avec dossier nutritionnel persistant
