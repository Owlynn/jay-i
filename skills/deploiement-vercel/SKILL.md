---
name: deploiement-vercel
description: Mettre en ligne une modification d'un site de Jay hébergé sur Vercel, de façon sûre (pousser la branche, attendre et vérifier l'aperçu, puis passer en production seulement avec l'accord de Jay). À utiliser après une modification de site, quand Jay demande de déployer, de mettre en ligne, de voir l'aperçu ou de fusionner dans main, ou quand un déploiement Vercel échoue.
---

# Déploiement Vercel

Répondre en français, sans tiret long. Jay vérifie souvent depuis son téléphone : lui donner un lien d'aperçu qui marche et un résumé court.

## Le parcours

1. **Pousser la branche de travail** (jamais `main` directement). Vercel crée un déploiement d'aperçu pour chaque push.
2. **Attendre le déploiement** : le retrouver avec les outils Vercel (liste des déploiements du projet, filtrés sur la branche ou le commit), puis suivre son état jusqu'à `READY` ou `ERROR`. Ne pas boucler à l'aveugle : vérifier à intervalles raisonnables.
3. **Si `ERROR`** : lire les journaux de build, trouver la vraie cause, corriger, repousser. Causes fréquentes :
   - variable d'environnement manquante pour l'environnement *Preview* ;
   - aperçu construit **avant** l'ajout d'une variable : il faut redéployer (nouveau build) pour qu'elle soit prise en compte ;
   - dépendance ou version de Node différente de celle en local.
4. **Vérifier l'aperçu pour de vrai**, pas seulement l'état `READY` :
   - les pages principales répondent et affichent le bon contenu (outil de lecture d'URL Vercel, qui passe la protection des aperçus) ;
   - les routes serveur et les données (Supabase, formulaires) renvoient ce qu'il faut ;
   - si possible, un coup d'œil visuel avec la skill `webapp-testing` (mobile compris).
5. **Envoyer à Jay** : le lien de l'aperçu, ce qui a changé en 2 à 4 points, ce qui a été vérifié, et ce qui n'a pas pu l'être.
6. **Production seulement avec son accord explicite** (« go », « fusionne », « mets en ligne »). Alors fusionner la branche dans `main` (Vercel déploie la production), puis vérifier le site en production de la même façon.

## Variables d'environnement

- Les ajouter pour *Preview* et *Production* (et *Development* si utile).
- Ne jamais afficher, déchiffrer ni recopier la valeur d'un secret. Si une valeur manque, demander à Jay de l'ajouter dans le tableau de bord Vercel, en lui donnant le chemin exact.
- Après tout ajout ou changement de variable, redéployer.

## En cas de problème en production

- Regarder d'abord les erreurs d'exécution, puis les journaux.
- Si le site est cassé et que la cause n'est pas évidente, proposer à Jay de revenir au déploiement précédent pendant qu'on corrige.

## À ne pas faire

- Pas de fusion dans `main` ni de mise en production sans l'accord de Jay.
- Pas de pull request sauf demande.
- Ne pas dire « c'est en ligne » sans avoir vérifié la page.
