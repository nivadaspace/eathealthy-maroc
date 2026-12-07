# EatHealthy Maroc 🇲🇦

**Bien manger, au bon prix. | ناكلو صحي وبثمن مناسب | Eat well, spend wisely.**

A free, multilingual, privacy-friendly Moroccan meal planner. An initial open-source release, not a clinically validated nutrition service.

## Démarrer
Ouvrir `index.html` dans un navigateur après extraction. Aucun compte, serveur ou installation nécessaire. Pour publier, suivre [GUIDE.md](GUIDE.md).

## Fonctionnalités
- 11 recettes, trois repas par jour, planification de 1, 3 ou 7 jours pour 1 à 12 personnes.
- Budget total en MAD ; choix parmi les combinaisons de repas avec priorité à la variété et aux apports énergétiques/protéiques.
- Nutrition : IMC, métabolisme de base Mifflin–St Jeor, estimation du maintien selon activité.
- Liste de courses agrégée et export texte, cases à cocher.
- FR / AR / darija en écriture arabe / EN, direction RTL.

## Technical structure
`index.html` (UI), `assets/style.css` (design), `assets/data.js` (food and recipes), `assets/core.js` (pure calculations), `assets/app.js` (UI and translations), `tests/` (Node assertions). No external dependencies.

## Data and safety
Prices and nutritional values are illustrative manually entered approximations, not verified market observations or a validated food composition dataset. Ingredients are raw edible weights except eggs (units); milk is approximated by weight. Prices cover consumed quantities, not package purchase prices, spices, utilities or waste. Recipe calories and macros are rounded only at display. The planner uses a generic 1750–2450 kcal and ≥55 g protein per person per day range; it is not personalized and does not guarantee micronutrient adequacy. Nutrition calculator is only for adults, not pregnancy/lactation or clinical use. Allergens are not filtered. No medical recommendations. See [DATA.md](DATA.md).

## Privacy
No analytics, accounts, or transmission of nutrition inputs by the app. Only language preference is stored locally. Hosting provider may process ordinary access logs.

## Contributing
See [CONTRIBUTING.md](CONTRIBUTING.md). Run `node tests/core.test.cjs` (Node 22 recommended). MIT license. Initial code generated with AI assistance; maintainers should review and validate before broader use.
