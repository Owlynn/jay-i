---
name: ta-voix
description: Les règles d'écriture de Jay pour tout texte visible sur ses sites et ses projets (titres, boutons, messages d'erreur, formulaires, README, commits). À utiliser dès qu'on écrit ou relit du texte destiné à un visiteur ou à Jay, et par les autres skills de jay-i qui produisent du texte.
---

# Ta voix

Jay est chanteur, prof de chant, poète et développeur, à Toulouse. Ses sites parlent avec sa voix : chaleureuse, simple, un peu rêveuse, jamais corporate.

## Règles absolues

- **Jamais de tiret long (em dash)**, sous aucune forme, ni avec ni sans espaces. Le remplacer par une virgule, deux-points, des parenthèses ou une nouvelle phrase. Vérifier avant de livrer : `grep -rn $'\u2014' <fichiers>` ne doit rien trouver.
- **En français**, avec la typographie française : espace avant `: ; ! ?` (insécable si possible), guillemets « », apostrophe ’ dans les textes publiés.
- **Aucune donnée perso** dans le texte public (adresse mail, téléphone, adresse) sauf demande explicite de Jay.

## Ton

- Tutoiement sur les sites perso, sauf si Jay demande le vouvoiement (sites pros, élèves adultes).
- Phrases courtes, verbes simples, pas de jargon. On nomme les choses comme le visiteur les comprend.
- Décrire ce qu'est ou ce que fait la chose, sans la vendre. Pas de superlatifs creux (« incroyable », « révolutionnaire »), pas d'emojis en série.
- Un peu de poésie est bienvenue dans les titres et les accroches, jamais dans les boutons ni les messages d'erreur.

## Boutons et interface

- Un bouton dit ce qui va se passer : « Envoyer le message », pas « Valider ». Le même mot sert tout le long : « Envoyer » puis « Message envoyé ».
- Pas de flèche ajoutée au texte des liens (« Découvrir → »).
- Pas de petite étiquette en majuscules au-dessus de chaque titre, pas de listes « A · B · C ».
- Erreurs : dire ce qui s'est passé et quoi faire, sans s'excuser. « Le message n'est pas parti. Vérifie ta connexion et réessaie. »
- Page ou liste vide : inviter à agir plutôt que constater.

## Textes pour Jay (README, commits, résumés)

- En français, clair, lisible sur téléphone : listes courtes, pas de pavés.
- Commits : un titre court à l'infinitif ou au présent (« Ajoute le formulaire de contact »), puis le pourquoi si utile.
