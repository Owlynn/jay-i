---
name: check-avant-mise-en-ligne
description: Passer un site de Jay au crible avant sa mise en ligne ou avant une grosse mise à jour (mobile, accessibilité, performance des images, référencement et partage, sécurité, formulaires, textes). À utiliser quand Jay dit qu'un site est presque prêt, demande une vérification, une relecture, un audit, ou avant de fusionner une grosse modification dans main.
---

# Check avant mise en ligne

Répondre en français, sans tiret long. Vérifier vraiment (lire le code, ouvrir les pages, lancer les outils), ne pas cocher de mémoire.

## Comment procéder

1. Lire le projet (README, pages, composants, configuration) et ouvrir l'aperçu ou le site en local.
2. Passer chaque rubrique ci-dessous. Pour l'affichage, utiliser la skill `webapp-testing` : captures en mobile (390 px de large) et en ordinateur, console du navigateur.
3. Corriger directement ce qui est simple et sans risque. Lister le reste.
4. Rendre à Jay un bilan court : ✅ ce qui va, 🔧 ce qui a été corrigé, ⚠️ ce qui reste à décider ou à faire par lui.

## Les rubriques

**Mobile et affichage**
- Rien ne déborde en largeur sur mobile, textes lisibles sans zoomer, boutons assez grands pour le doigt.
- Pas d'erreur dans la console du navigateur.

**Accessibilité**
- Navigation possible au clavier, focus visible.
- Contrastes suffisants, images avec un texte alternatif utile (ou vide si décoratives).
- Animations réduites si le visiteur l'a demandé (`prefers-reduced-motion`).
- Un seul `h1` par page, langue déclarée (`lang="fr"`).

**Images et vitesse**
- Images à la bonne taille et en format moderne (WebP ou AVIF), servies optimisées (par exemple l'optimisation d'images Vercel).
- `loading="lazy"` sous la ligne de flottaison, largeur et hauteur indiquées pour éviter les sauts de mise en page.
- Pas de grosse bibliothèque chargée pour rien.

**Référencement et partage**
- Titre et description uniques par page.
- Aperçu de partage (Open Graph : titre, description, image), favicon, couleur de thème.
- `robots.txt` et plan du site si le site a plusieurs pages. Liens internes qui marchent.

**Sécurité**
- Aucun secret dans le code ni dans l'historique récent (`git log -p` sur les derniers commits, recherche de `key`, `token`, `secret`, `password`).
- Côté navigateur, seulement des clés publiques. Supabase : RLS activée sur chaque table exposée, règles qui ne laissent lire que ce qui doit l'être (voir la skill `supabase`).
- Aucune route serveur qui sert de relais ouvert (proxy vers n'importe quelle URL).
- Pas d'adresse mail en clair dans la page.

**Formulaires**
- Envoi testé, message de confirmation et message d'erreur clairs.
- Protection anti-spam (champ piège, ou celle du service utilisé).

**Textes**
- Relecture avec la skill `ta-voix` : pas de tiret long (`grep -rn $'\u2014'`), pas de faute, pas de texte provisoire oublié (« Lorem », « TODO », « exemple »).

**Après la mise en ligne**
- Vérifier le vrai domaine (HTTPS, version avec et sans `www`).
