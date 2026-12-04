// Au démarrage d'une session : compare le catalogue jay-i aux skills actives
// dans le projet, et le signale à Claude (et à Jay) en une ligne.
// Lit uniquement des fichiers locaux : aucun accès réseau, jamais bloquant.
const fs = require('fs');
const path = require('path');

function lireJson(fichier) {
  try { return JSON.parse(fs.readFileSync(fichier, 'utf8')); } catch { return null; }
}

try {
  const racinePlugin = process.env.CLAUDE_PLUGIN_ROOT || path.join(__dirname, '..');
  const catalogue = lireJson(path.join(racinePlugin, '.claude-plugin', 'marketplace.json'));
  if (!catalogue || !Array.isArray(catalogue.plugins)) process.exit(0);

  const projet = process.env.CLAUDE_PROJECT_DIR || process.cwd();
  const actives = new Set();
  for (const nom of ['settings.json', 'settings.local.json']) {
    const reglages = lireJson(path.join(projet, '.claude', nom));
    for (const [id, active] of Object.entries((reglages && reglages.enabledPlugins) || {})) {
      if (active && id.endsWith('@jay-i')) actives.add(id.slice(0, -'@jay-i'.length));
    }
  }

  const toutes = catalogue.plugins.map((p) => p.name).filter((n) => n !== 'catalogue-jay-i');
  const absentes = toutes.filter((n) => !actives.has(n));
  const skills = (n) => (n > 1 ? `${n} skills` : `${n} skill`);
  const message = absentes.length
    ? `Catalogue jay-i : ${skills(toutes.length)}, ${absentes.length > 1 ? `${absentes.length} pas encore actives` : '1 pas encore active'} ici (${absentes.join(', ')}).`
    : `Catalogue jay-i : ${toutes.length > 1 ? `les ${toutes.length} skills sont actives` : 'la skill est active'} dans ce projet.`;
  const contexte = absentes.length
    ? `${message} Si Jay commence un vrai travail sur ce projet, utilise la skill catalogue-jay-i pour lui dire lesquelles seraient utiles, sans rien activer sans son accord.`
    : message;

  process.stdout.write(JSON.stringify({
    systemMessage: message,
    hookSpecificOutput: { hookEventName: 'SessionStart', additionalContext: contexte },
  }));
} catch {
  process.exit(0);
}
