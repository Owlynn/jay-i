# jay-i

Ma bibliothèque de skills Claude, rangée à un seul endroit et utilisable sur tous mes projets.

## Les skills

| Plugin | Ce qu'elle fait | Source |
| --- | --- | --- |
| `catalogue-jay-i` | À l'ouverture d'un projet, signale les skills de jay-i pas encore actives, et aide à choisir et activer les utiles | Jay |
| `nouveau-projet-jay` | Démarrer un nouveau site avec ma recette (Nuxt ou HTML simple, Supabase, Vercel) et les protections dès le départ | Jay |
| `deploiement-vercel` | Mettre en ligne sur Vercel sans risque : aperçu vérifié, puis production seulement avec mon accord | Jay |
| `check-avant-mise-en-ligne` | Vérifier un site avant sa mise en ligne : mobile, accessibilité, images, référencement, sécurité, formulaires, textes | Jay |
| `ta-voix` | Mes règles d'écriture pour les textes des sites (français, sans tiret long, ton simple) | Jay |
| `frontend-design` | Design visuel distinctif, loin des clichés de sites générés | [anthropics/skills](https://github.com/anthropics/skills), licence Apache 2.0 |
| `webapp-testing` | Ouvrir le site dans un vrai navigateur, prendre des captures, lire la console | [anthropics/skills](https://github.com/anthropics/skills), licence Apache 2.0 |
| `skill-creator` | Créer, améliorer et tester des skills | [anthropics/skills](https://github.com/anthropics/skills), licence Apache 2.0 |
| `supabase` | Base, sécurité RLS, stockage, fonctions, migrations, dépannage Supabase | [supabase/agent-skills](https://github.com/supabase/agent-skills), licence MIT |
| `postgres-best-practices` | Schéma, index, requêtes et performances Postgres | [supabase/agent-skills](https://github.com/supabase/agent-skills), licence MIT |
| `claude-seo` | Audit complet du référencement et plan d'action : technique, contenu, données structurées, SEO local, visibilité dans les IA. Lancer `/seo setup` une fois, puis `/seo audit <url>` | [AgriciDaniel/claude-seo](https://github.com/AgriciDaniel/claude-seo) v2.7.1, licence MIT, installée depuis son dépôt (version figée) |

Les skills copiées gardent leur licence d'origine dans leur dossier (`LICENSE.txt`). Pour les mettre à jour, recopier le dossier depuis le dépôt source.

`claude-seo` est trop grosse pour être copiée (29 skills, 20 agents, scripts Python) : le catalogue pointe vers son dépôt d'origine, figé sur une version précise. Pour la mettre à jour, remplacer le `sha` dans `.claude-plugin/marketplace.json` après avoir relu les changements.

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
