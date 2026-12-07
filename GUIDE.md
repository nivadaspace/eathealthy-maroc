# Guide débutant — de ZIP à GitHub Pages

1. Extraire le ZIP. Ouvrir le dossier EatHealthy-Maroc et double-cliquer sur index.html pour tester.
2. Créer un compte sur https://github.com/ et confirmer son email.
3. Aller sur https://github.com/new ; nom : `eathealthy-maroc`, visibilité Public. Ne pas initialiser avec README ou licence (déjà fournis). Créer le dépôt.
4. Sur la page du dépôt vide, cliquer sur uploading an existing file. Glisser les fichiers **à l'intérieur** du dossier extrait, pas le ZIP ni le dossier parent. Vérifier que index.html et assets/ se trouvent à la racine. Les fichiers cachés (.github et .nojekyll) peuvent nécessiter de les afficher ou de passer par GitHub Desktop/Git. Le site fonctionne sans le workflow de tests.
5. Commit message : `Initial release of EatHealthy Maroc`. Commit changes.
6. Settings > Pages > Build and deployment > Source : Deploy from a branch > main > /(root) > Save. Après succès du déploiement, l'adresse affichée devrait être https://VOTRE-PSEUDO.github.io/eathealthy-maroc/ . Ne pas confondre cette adresse indicative avec un site déjà publié.
7. Tester le lien sur téléphone et ordinateur ; dans About du dépôt, ajouter le lien et les topics nutrition, morocco, meal-planner, open-source, accessibility.
8. Pour modifier, éditer un fichier dans GitHub (crayon) puis Commit changes. Vérifier l'onglet Actions.

## Alternative Git (préserve les fichiers cachés)
Installer Git depuis https://git-scm.com/ ; ouvrir un terminal dans le dossier extrait. Remplacer VOTRE-PSEUDO par votre identifiant réel.

```sh
git init -b main
git add .
git commit -m "Initial release of EatHealthy Maroc"
git remote add origin https://github.com/VOTRE-PSEUDO/eathealthy-maroc.git
git push -u origin main
```
Si Git demande un nom et email, configurer `git config user.name "Votre nom"` et `git config user.email "Votre email GitHub ou noreply"`. Utiliser l'authentification GitHub proposée (pas de mot de passe dans le code). Puis suivre l'étape Pages.

Documentation officielle : https://docs.github.com/en/pages/quickstart

## Claude for Open Source
https://claude.com/contact-sales/claude-for-oss
La publication seule ne garantit pas l'éligibilité. Construire un historique réel, documenter l'utilité, inviter des contributeurs et faire vérifier les données. Ne jamais inventer des utilisateurs, stars ou contributions. Consulter les conditions actuelles et utiliser le formulaire officiel.
