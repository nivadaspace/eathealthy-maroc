# EatHealthy Maroc 2.0.0 🇲🇦

**Bien manger, au bon prix. | ناكلو صحي وبثمن مناسب | Eat well, spend wisely.**

A free, multilingual, privacy-friendly Moroccan meal planner. This open-source project provides illustrative nutrition estimates.

## Démarrer
Ouvrir `index.html` dans un navigateur après extraction. Aucun compte, serveur ou installation nécessaire. Pour publier sur GitHub Pages, choisir **Deploy from a branch → main → /(root)** dans **Settings → Pages**. Les fichiers et liens internes utilisent des chemins relatifs. Le [guide de publication](GUIDE.md) détaille la procédure.

## Fonctionnalités
- 11 recettes, trois repas par jour, planification de 1, 3 ou 7 jours pour 1 à 12 personnes.
- Budget total en MAD ; choix parmi les combinaisons de repas avec priorité à la variété et aux apports énergétiques/protéiques.
- Nutrition : IMC, métabolisme de base Mifflin–St Jeor, estimation du maintien selon activité.
- Liste de courses agrégée et export texte, cases à cocher.
- FR / AR / darija en écriture arabe / EN, avec interface RTL en arabe et en darija.
- Design responsive inspiré du zellige, barre de navigation mobile adaptée aux zones sûres iOS et Android, et animations compatibles avec la préférence de mouvement réduit.
- Thèmes clair et sombre selon la préférence système, avec bascule mémorisée.
- Graphiques des macronutriments par recette et comparaison du métabolisme de base au maintien estimé. Les libellés et les valeurs restent lisibles indépendamment des couleurs.

## Technical structure
`index.html` (UI), `assets/style.css` (design), `assets/data.js` (food and recipes), `assets/core.js` (pure calculations), `assets/app.js` (UI and translations), `tests/` (Node assertions). No external dependencies, paid services, or API keys. See [CHANGELOG.md](CHANGELOG.md).

## Data and safety
Prices and nutritional values are illustrative manually entered approximations, not verified market observations or a validated food composition dataset. Ingredients are raw edible weights except eggs (units); milk is approximated by weight. Prices cover consumed quantities, not package purchase prices, spices, utilities or waste. Recipe calories and macros are rounded only at display. The planner uses a generic 1750–2450 kcal and ≥55 g protein per person per day range; it is not personalized and does not guarantee micronutrient adequacy. Nutrition calculator is only for adults, not pregnancy/lactation or clinical use. Allergens are not filtered. No medical recommendations. See [DATA.md](DATA.md).

## Privacy
No analytics, accounts, or transmission of nutrition inputs by the app. Only the language and explicit theme preferences are stored locally. Hosting provider may process ordinary access logs.

## Crédits photos

Les photos locales illustrent trois plats. Les 11 recettes restent disponibles. Les fichiers WebP redimensionnés suivent les licences de leurs sources, avec recadrage à l’affichage.

| Fichier | Auteur | Licence | Source |
| --- | --- | --- | --- |
| `tagine.webp` | Slothtysloth | [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/) | [Tajinezitounepoulet](https://commons.wikimedia.org/wiki/File:Tajinezitounepoulet.jpg) |
| `couscous.webp` | Lmmima | [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/) | [Moroccan cuscus, from Casablanca, September 2018](https://commons.wikimedia.org/wiki/File:Moroccan_cuscus,_from_Casablanca,_September_2018.jpg) |
| `harira.webp` | Interstates | [CC BY 3.0](https://creativecommons.org/licenses/by/3.0/) | [Harira fyldig marrokansk suppe](https://commons.wikimedia.org/wiki/File:Harira_fyldig_marrokansk_suppe.jpg) |

## Contributing
See [CONTRIBUTING.md](CONTRIBUTING.md). Run `node tests/core.test.cjs` and `node --check assets/app.js` (Node 22 recommended). MIT license. Initial code generated with AI assistance; maintainers should review and validate before broader use.
