# jay-i

Ma bibliothèque de skills Claude, rangée à un seul endroit et utilisable sur tous mes projets.

## Les skills

| Plugin | Ce qu'elle fait | Source |
| --- | --- | --- |
| `catalogue-jay-i` | À l'ouverture d'un projet, signale les skills de jay-i pas encore actives, et aide à choisir et activer les utiles | Jay |
| `frontend-design` | Design visuel distinctif, loin des clichés de sites générés | [anthropics/skills](https://github.com/anthropics/skills), licence Apache 2.0 |

## Utiliser une skill dans un projet

Dans Claude Code, une seule fois par machine ou par projet :

```
/plugin marketplace add Owlynn/jay-i
/plugin install catalogue-jay-i@jay-i
/plugin install frontend-design@jay-i
```

`catalogue-jay-i` est celle à mettre partout : à chaque ouverture du projet, elle compare le catalogue aux skills actives et le signale. Demande ensuite « quelles skills de jay-i seraient utiles ici ? » pour avoir le détail et les activer.

Pour qu'elle se charge toute seule (y compris dans les sessions cloud), ajouter au fichier `.claude/settings.json` du projet :

```json
{
  "extraKnownMarketplaces": {
    "jay-i": { "source": { "source": "github", "repo": "Owlynn/jay-i" } }
  },
  "enabledPlugins": {
    "catalogue-jay-i@jay-i": true,
    "frontend-design@jay-i": true
  }
}
```

## Ajouter une nouvelle skill

1. Créer `skills/<nom>/SKILL.md` (avec l'en-tête `name` et `description`).
2. Ajouter une entrée dans `.claude-plugin/marketplace.json`, sur le modèle de `frontend-design`.
3. Ajouter une ligne au tableau ci-dessus.

Les projets récupèrent la nouvelle version avec `/plugin marketplace update jay-i`.
