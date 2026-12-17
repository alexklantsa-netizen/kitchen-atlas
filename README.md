# Kitchen Atlas

A searchable recipe book with 504 dishes from 31 national cuisines, sorted into breakfast, lunch, dinner, dessert and drinks (26 desserts and 20 drinks, plus buckwheat and cauliflower dishes).

- Search by ingredient or dish (try `fish`, `chicken`, `eggs`).
- Leave something out with a minus, for example `fish -shrimp`.
- Filter by meal, country, diet (vegetarian, vegan, pescatarian), time and calories, and sort by price, time or calories.
- Save favorites with the heart. They are kept in your browser.
- Add recipes to a shopping list. Ingredients from all recipes are added together, with checkboxes and a Copy button.
- Open a dish to choose the number of people. Ingredients, calories and price scale with it. You can print any recipe.
- Every recipe has a drawn plate illustration made in the browser by `art.js` from the recipe name and ingredients. To use a real photo instead, save it as `photos/<slug>.jpg` (the slug is in `recipes.json`) and run `python data/build.py`.
- Six languages: English, Ukrainian, Polish, German, Spanish and French. The language menu is in the header, the choice is remembered, and the first visit follows the browser language. The interface, country names, dish names and search words are translated, so you can search "риба", "pescado" or "Kartoffel". All six languages are translated in full: every ingredient and every cooking step of all 402 recipes, the shopping list, and search by ingredient.
- To fix or add a dish translation, edit the lines in `data/names/` (one dish per line: English name, then Ukrainian, Polish, German, Spanish and French, separated by `|`) and run `python data/i18n.py`. Interface text and the ingredient search words live in `lang.js`.
- Recipe text in the five non-English languages lives in `data/uk/*.txt`, `data/pl/*.txt`, `data/de/*.txt`, `data/es/*.txt` and `data/fr/*.txt` (one recipe per line: `id|ingredient;ingredient;...|step~step~step~step`, names only, because quantities and units are scaled by the page). Run `python data/i18n_recipes.py uk --final` (or `pl`, `de`, `es`, `fr`) to check it against `recipes.json` (ingredient and step counts, numbers in steps, stray letters from the wrong alphabet) and write `i18n/uk-recipes.json` (or `pl`, `de`, `es`, `fr`). A language gets this treatment when its entry in `lang.js` has `full: true` plus `units` and `cont` (unit words; Slavic languages use four forms: one, few, many, fractions; German, Spanish and French use singular and plural with `fracSing: true`).
- Smooth transitions throughout, switched off for people who prefer reduced motion.
- Surprise me picks a random dish from the current results. Light, dark and automatic themes.

Prices are rough supermarket estimates and calories are estimates for one serving. They are guides, not exact figures.

## Run it

It is a static site. Serve the folder with any web server, for example `python -m http.server`, and open `index.html`.

## Add recipes

Recipes live in `data/*.txt`, one per line: `name|cuisine|meals|minutes|price per serving (USD)|category|ingredients (for 2, separated by ;)|steps (separated by ~)`.
Calories per serving are listed in `data/kcal.txt` in the same order. Run `python data/build.py` from the repo root to rebuild `recipes.json`.

## More features

- **Related recipes** at the bottom of every recipe, picked by cuisine, main ingredient, meal and cooking time.
- **Cook mode** makes the steps bigger and keeps the phone screen awake while you cook.
- **Step timers**: any step that mentions a time (for example "cook 15 minutes") gets a button that starts a countdown. Several timers can run at once, and an alarm sounds and the phone vibrates when time is up. This works in all six languages.
- **Servings are remembered**: the number of people you chose last is used for the next recipe you open.
- **Meal plan** (week view): on any recipe tap the days you want to cook it, then open Meal plan in the header to see each day with its calories, change servings, and add the whole week to the shopping list in one tap. Day names follow the chosen language.
- **My notes and rating**: every recipe has a 1 to 5 star rating and a notes box for your own tweaks. They are saved on the device as you type.
- **Back up and restore** (links under the page footer): save favorites, shopping list, meal plan and notes to a small file, and restore it on another device or browser. Restoring merges with what is already there, so nothing is lost.
- **Share** sends the recipe link (the share sheet on phones, copy to clipboard on computers).
- **Works offline** once opened on the website: `sw.js` keeps the pages and recipes saved on the device, and `manifest.webmanifest` lets browsers install it as an app. The service worker only runs on the real https website, never on a local test server.
