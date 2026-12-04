---
name: nouveau-projet-jay
description: Démarrer un nouveau site ou projet web de Jay avec sa recette habituelle (Nuxt ou HTML/JS simple, Supabase, Vercel, GitHub Owlynn) et les bonnes protections dès le départ. À utiliser quand Jay veut créer un nouveau site, une nouvelle appli ou un nouveau dépôt, ou repartir proprement sur un projet vide.
---

# Nouveau projet de Jay

Répondre en français, sans tiret long. Jay travaille souvent depuis son téléphone : proposer, puis attendre son accord avant les étapes qui engagent (création de dépôt, de projet Vercel, achat de domaine).

## 1. Cadrer en quelques lignes (puis attendre le go)

Proposer en 5 à 10 lignes maximum :
- **Ce que fait le site** et pour qui, en une phrase.
- **La pile** :
  - *HTML/CSS/JS simple* pour un site vitrine ou une page unique ;
  - *Nuxt* (dernière version stable, avec `@nuxt/content` si le contenu change souvent) dès qu'il y a plusieurs pages, du contenu à gérer ou une route serveur ;
  - *Supabase* seulement s'il y a des données à stocker ou à lire ;
  - *Formspree* pour un simple formulaire de contact.
- **Les pages** et le design en deux phrases (utiliser la skill `frontend-design` pour le design).
- **Ce dont Jay devra s'occuper** : clés, domaine, comptes.

## 2. Créer le dépôt

- Dépôt privé sur le compte GitHub **Owlynn**, nom court en minuscules avec tirets.
- Travailler sur une branche de travail, pas directement sur `main`, sauf pour le tout premier commit d'un dépôt vide.

## 3. Le socle (à mettre dans tout projet)

- `README.md` en français : à quoi sert le projet, comment le lancer, où modifier le contenu, quelles variables d'environnement.
- `.gitignore` avec au minimum `node_modules`, `.env`, `.env.*` (sauf `.env.example`), `.nuxt`, `.output`, `.vercel`, `.DS_Store`.
- `.env.example` : la liste des variables, **sans aucune valeur secrète**.
- `.claude/settings.json` qui branche jay-i :
  ```json
  {
    "extraKnownMarketplaces": {
      "jay-i": { "source": { "source": "github", "repo": "Owlynn/jay-i" } }
    },
    "enabledPlugins": {
      "catalogue-jay-i@jay-i": true
    }
  }
  ```
  Ajouter les autres skills utiles avec la skill `catalogue-jay-i`.
- Une structure pensée pour être **facile à faire évoluer** : le contenu (textes, liens, sections) dans des fichiers de données (YAML, JSON ou Nuxt Content), pas en dur dans les composants.

## 4. Secrets et sécurité dès le départ

- Ne **jamais** commiter une clé, un jeton ou un mot de passe. Les secrets vont dans les variables d'environnement Vercel (et Supabase pour les fonctions).
- Côté navigateur, seulement des clés publiques prévues pour (clé `anon` ou publishable de Supabase), et **RLS activée** sur chaque table avec des règles qui n'exposent que ce qui doit l'être. Voir la skill `supabase`.
- La clé `service_role` de Supabase ne quitte jamais le serveur.
- Formulaires : un champ piège anti-spam (honeypot) et aucune adresse mail en clair dans la page.

## 5. Brancher Vercel

- Créer le projet Vercel relié au dépôt, ajouter les variables d'environnement (Preview et Production).
- Pour la suite (aperçu, vérification, mise en production), suivre la skill `deploiement-vercel`.

## 6. Finir

- Écrire les textes avec la skill `ta-voix`.
- Avant la première mise en ligne, passer la skill `check-avant-mise-en-ligne`.
- Résumer à Jay en quelques lignes : ce qui est en place, le lien de l'aperçu, ce qu'il lui reste à faire.
