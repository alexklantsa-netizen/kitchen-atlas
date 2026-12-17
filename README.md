# Kitchen Atlas

A searchable recipe book with 402 dishes from 31 national cuisines, sorted into breakfast, lunch and dinner.

- Search by ingredient or dish (try `fish`, `chicken`, `eggs`).
- Leave something out with a minus, for example `fish -shrimp`.
- Filter by meal, country, diet (vegetarian, vegan, pescatarian), time and calories, and sort by price, time or calories.
- Save favorites with the heart. They are kept in your browser.
- Add recipes to a shopping list. Ingredients from all recipes are added together, with checkboxes and a Copy button.
- Open a dish to choose the number of people. Ingredients, calories and price scale with it. You can print any recipe.
- Surprise me picks a random dish from the current results. Light, dark and automatic themes.

Prices are rough supermarket estimates and calories are estimates for one serving. They are guides, not exact figures.

## Run it

It is a static site. Serve the folder with any web server, for example `python -m http.server`, and open `index.html`.

## Add recipes

Recipes live in `data/*.txt`, one per line: `name|cuisine|meals|minutes|price per serving (USD)|category|ingredients (for 2, separated by ;)|steps (separated by ~)`.
Calories per serving are listed in `data/kcal.txt` in the same order. Run `python data/build.py` from the repo root to rebuild `recipes.json`.
