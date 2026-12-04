---
name: catalogue-jay-i
description: Fait le point sur les skills du catalogue jay-i (dépôt GitHub Owlynn/jay-i) pour le projet en cours. Dire lesquelles existent, lesquelles sont déjà actives ici, lesquelles seraient utiles, et les activer si Jay le demande. À utiliser à l'ouverture d'un projet, quand le rappel du catalogue jay-i apparaît en début de session, ou quand Jay demande quelles skills il a, ce qu'il pourrait brancher, ou d'ajouter une skill de jay-i au projet.
---

# Catalogue jay-i

jay-i est la bibliothèque de skills de Jay : un dépôt GitHub (Owlynn/jay-i) qui sert de catalogue de plugins Claude Code. Cette skill fait le point entre ce catalogue et le projet ouvert.

Répondre en français. Ne jamais utiliser le tiret long (em dash), sous aucune forme.

## 1. Lire le catalogue

Prendre la version la plus fraîche disponible, dans cet ordre :

1. Sur GitHub : `gh api repos/Owlynn/jay-i/contents/.claude-plugin/marketplace.json --jq .content | base64 -d`, ou à défaut `curl -s https://raw.githubusercontent.com/Owlynn/jay-i/main/.claude-plugin/marketplace.json`.
2. Copie locale du catalogue : `~/.claude/plugins/marketplaces/jay-i/.claude-plugin/marketplace.json`, ou le dossier du plugin (`${CLAUDE_PLUGIN_ROOT}/.claude-plugin/marketplace.json`). Si c'est la seule source qui répond, le dire : la liste peut dater de la dernière mise à jour (`/plugin marketplace update jay-i`).

Chaque entrée de `plugins` est une skill installable : son `name`, sa `description`, et le dossier de sa skill dans `skills`. Pour mieux juger, lire au besoin la `description` en tête du `SKILL.md` correspondant.

## 2. Voir ce qui est actif dans le projet

Lire `.claude/settings.json` à la racine du projet (puis `.claude/settings.local.json` s'il existe). Une skill est active ici si `enabledPlugins` contient `"<nom>@jay-i": true`. Noter aussi si `extraKnownMarketplaces` déclare déjà `jay-i`.

## 3. Juger ce qui serait utile

Regarder rapidement de quoi parle le projet : README, `package.json` ou équivalent, structure des dossiers. Rapprocher chaque skill non active de ce que le projet fait réellement. Ne recommander une skill que pour une raison concrète tirée du projet, en une phrase.

## 4. Présenter le point à Jay

Court et lisible sur téléphone :

- Une ligne de contexte : nom du projet, nombre de skills dans le catalogue.
- Un tableau : skill, ce qu'elle fait (en mots simples), active ici (oui ou non), utile ici (oui, non ou peut-être, avec la raison).
- Une question finale : lesquelles activer. S'il n'y a rien d'utile à ajouter, le dire en une ligne et s'arrêter là.

## 5. Activer, seulement si Jay le demande

Ajouter ou compléter `.claude/settings.json` du projet sans effacer ce qui s'y trouve déjà :

```json
{
  "extraKnownMarketplaces": {
    "jay-i": { "source": { "source": "github", "repo": "Owlynn/jay-i" } }
  },
  "enabledPlugins": {
    "<nom>@jay-i": true
  }
}
```

Puis dire que la skill sera chargée à la prochaine session du projet (ou tout de suite avec `/plugin install <nom>@jay-i` sur sa machine). Commiter et pousser selon les règles de branche de la session, sans créer de pull request sauf demande.

## À ne pas faire

- Ne rien activer ni modifier sans l'accord de Jay.
- Ne pas inventer de skill absente du catalogue. Si Jay en veut une nouvelle, proposer de la créer dans jay-i (dossier `skills/<nom>/`, entrée dans `marketplace.json`, ligne dans le README).
