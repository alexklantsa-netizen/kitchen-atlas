/* Kitchen Atlas: interface text for every language, country names, search words, and an ingredient word list. */
(function () {
  var C = 'American|Brazilian|British|Chinese|Ethiopian|Filipino|French|Georgian|German|Greek|Hungarian|Indian|Indonesian|Israeli|Italian|Jamaican|Japanese|Korean|Lebanese|Mexican|Moroccan|Peruvian|Polish|Portuguese|Russian|Spanish|Swedish|Thai|Turkish|Ukrainian|Vietnamese'.split('|');
  function zip(list) { var o = {}; C.forEach(function (k, i) { o[k] = list.split('|')[i]; }); return o; }

  var L = {};

  L.en = {
    name: 'English', locale: 'en-US', code: 'EN',
    sub: '{n} dishes from {c} national cuisines for breakfast, lunch, dinner, dessert and drinks.', subLoad: 'Loading recipes…',
    loadFail: 'The recipes could not be loaded. Reload the page to try again.',
    favorites: 'Favorites', shopList: 'Shopping list', tracker: 'Calorie tracker', themeauto: 'Auto', themelight: 'Light', themedark: 'Dark', themeAria: 'Theme: {t}. Tap to change.',
    ph: 'Search fish, chicken, borscht…', searchAria: 'Search recipes', clearAria: 'Clear search',
    tip: 'Put a minus before a word to leave it out, like <code>fish -shrimp</code>. Press <code>/</code> to jump to search.',
    chipsAria: 'Quick searches', mealAria: 'Meal', all: 'All', b: 'Breakfast', l: 'Lunch', d: 'Dinner', s: 'Dessert', x: 'Drink', filters: 'Filters', filtersAria: 'Filters', langAria: 'Language',
    country: 'Country', allCountries: 'All countries', diet: 'Diet', any: 'Any', veg: 'Vegetarian', vegan: 'Vegan', pesc: 'Pescatarian',
    calories: 'Calories', lt400: 'Under 400', mid: '400 to 600', gt600: 'Over 600', time: 'Time', t20: 'Up to 20 min', t40: 'Up to 40 min', t60: 'Up to 60 min',
    sort: 'Sort', sbest: 'Best match', sprice: 'Cheapest first', stime: 'Quickest first', skcal: 'Lightest first', sname: 'A to Z', cur: 'Prices in',
    recipe: { one: 'recipe', other: 'recipes' }, forQ: ' for “{q}”', favTag: 'favorites', reset: 'Reset all', surprise: 'Surprise me',
    foot: 'Prices are rough supermarket estimates and calories are estimates for one serving. Use them as a guide.',
    noFavT: 'No favorites yet.', noFavB: 'Tap the heart on any recipe to save it here.', noRecT: 'No recipes found.', noRecB: 'Try a different word, such as fish, chicken or rice, or reset the filters.',
    cardPrice: '{p} / person', kcal: 'kcal', min: 'min', cuisinePill: '{c} cuisine',
    addFav: 'Add to favorites', savedFav: 'Saved to favorites', addCart: 'Add to shopping list', inCart: 'In shopping list', print: 'Print', closeRecipe: 'Close recipe', closeList: 'Close shopping list',
    favAdd: 'Add {n} to favorites', favRem: 'Remove {n} from favorites',
    people: 'Number of people', fewer: 'Fewer people', more: 'More people', person: { one: 'person', other: 'people' },
    estPrice: 'Estimated price', perPerson: '{p} per person', priceNote: 'Typical supermarket prices; yours will vary by store and season.',
    caloriesH: 'Calories', kcalTotal: 'kcal total', kcalPer: '{e} kcal per person, estimated for one serving.',
    cookTime: 'Cooking time', priceLevel: 'Price level', ingCount: 'Ingredients', ingFor: 'Ingredients for {s} {p}', how: 'How to cook', tick: 'Tick each step as you go.', enNote: '',
    cartTitle: 'Shopping list', cartRecipes: 'Recipes', cartTotal: 'Estimated total for these recipes: {t}', cartBuy: 'Ingredients to buy',
    copy: 'Copy list', clear: 'Clear list', copied: 'Copied', copyBlocked: 'Copy is blocked here',
    emptyList: 'Your list is empty. Open a recipe, choose the number of people and tap <b>Add to shopping list</b>. Ingredients from all recipes are added together here.',
    cartFewer: 'Fewer people for {n}', cartMore: 'More people for {n}', cartRemove: 'Remove {n} from the list', lRecipes: 'Recipes:', lIngredients: 'Ingredients:',
    chips: [['Ukrainian', 'ukrainian'], ['Fish', 'fish'], ['Seafood', 'seafood'], ['Chicken', 'chicken'], ['Beef', 'beef'], ['Pork', 'pork'], ['Lamb', 'lamb'], ['Eggs', 'eggs'], ['Vegetarian', 'vegetarian'], ['Vegan', 'vegan'], ['Soup', 'soup'], ['Rice', 'rice'], ['Noodles', 'noodles'], ['Desserts', 'dessert'], ['Drinks', 'drink'], ['Buckwheat', 'buckwheat'], ['Cauliflower', 'cauliflower']],
    cuisines: zip(C.join('|'))
  };

  L.uk = {
    name: 'Українська', locale: 'uk-UA', code: 'UK',
    sub: '{n} страв із {c} національних кухонь для сніданку, обіду, вечері, десерту та напоїв.', subLoad: 'Завантаження рецептів…',
    loadFail: 'Не вдалося завантажити рецепти. Оновіть сторінку й спробуйте ще раз.',
    favorites: 'Обране', shopList: 'Список покупок', tracker: 'Калорії', themeauto: 'Авто', themelight: 'Світла', themedark: 'Темна', themeAria: 'Тема: {t}. Натисніть, щоб змінити.',
    ph: 'Риба, курка, борщ…', searchAria: 'Пошук рецептів', clearAria: 'Очистити пошук',
    tip: 'Поставте мінус перед словом, щоб його виключити, наприклад <code>риба -креветки</code>. Натисніть <code>/</code>, щоб перейти до пошуку.',
    chipsAria: 'Швидкий пошук', mealAria: 'Прийом їжі', all: 'Усі', b: 'Сніданок', l: 'Обід', d: 'Вечеря', s: 'Десерт', x: 'Напій', filters: 'Фільтри', filtersAria: 'Фільтри', langAria: 'Мова',
    country: 'Країна', allCountries: 'Усі країни', diet: 'Дієта', any: 'Будь-яка', veg: 'Вегетаріанське', vegan: 'Веганське', pesc: 'Пескетаріанське',
    calories: 'Калорії', lt400: 'До 400', mid: 'Від 400 до 600', gt600: 'Понад 600', time: 'Час', t20: 'До 20 хв', t40: 'До 40 хв', t60: 'До 60 хв',
    sort: 'Сортування', sbest: 'Релевантність', sprice: 'Спершу дешевші', stime: 'Спершу швидші', skcal: 'Спершу легші', sname: 'А — Я', cur: 'Ціни в',
    recipe: { one: 'рецепт', few: 'рецепти', many: 'рецептів', other: 'рецепта' }, forQ: ' за запитом «{q}»', favTag: 'обране', reset: 'Скинути все', surprise: 'Здивуй мене',
    foot: 'Ціни — приблизні, як у супермаркеті, а калорії — оцінка на одну порцію. Користуйтеся ними як орієнтиром.',
    noFavT: 'Обраного поки немає.', noFavB: 'Натисніть на серце біля будь-якого рецепта, щоб зберегти його тут.', noRecT: 'Рецептів не знайдено.', noRecB: 'Спробуйте інше слово, наприклад риба, курка чи рис, або скиньте фільтри.',
    cardPrice: '{p} / особа', kcal: 'ккал', min: 'хв', cuisinePill: '{c} кухня',
    addFav: 'Додати в обране', savedFav: 'В обраному', addCart: 'Додати до списку покупок', inCart: 'У списку покупок', print: 'Друк', closeRecipe: 'Закрити рецепт', closeList: 'Закрити список покупок',
    favAdd: 'Додати «{n}» в обране', favRem: 'Прибрати «{n}» з обраного',
    people: 'Кількість осіб', fewer: 'Менше осіб', more: 'Більше осіб', person: { one: 'особа', few: 'особи', many: 'осіб', other: 'особи' }, personFor: { one: 'особу', few: 'особи', many: 'осіб', other: 'особи' },
    estPrice: 'Орієнтовна ціна', perPerson: '{p} на особу', priceNote: 'Типові ціни в супермаркеті; у вашому магазині вони можуть відрізнятися залежно від сезону.',
    caloriesH: 'Калорії', kcalTotal: 'ккал загалом', kcalPer: '{e} ккал на особу, оцінка на одну порцію.',
    cookTime: 'Час приготування', priceLevel: 'Рівень цін', ingCount: 'Інгредієнти', ingFor: 'Інгредієнти на {s} {p}', how: 'Як готувати', tick: 'Позначайте кожен крок, коли виконаєте його.',
    enNote: 'Інгредієнти та кроки приготування поки що показано англійською.',
    cartTitle: 'Список покупок', cartRecipes: 'Рецепти', cartTotal: 'Орієнтовна сума за ці рецепти: {t}', cartBuy: 'Що купити',
    copy: 'Копіювати список', clear: 'Очистити список', copied: 'Скопійовано', copyBlocked: 'Тут копіювання заблоковано',
    emptyList: 'Ваш список порожній. Відкрийте рецепт, оберіть кількість осіб і натисніть <b>Додати до списку покупок</b>. Інгредієнти з усіх рецептів тут складаються разом.',
    cartFewer: 'Менше осіб для «{n}»', cartMore: 'Більше осіб для «{n}»', cartRemove: 'Прибрати «{n}» зі списку', lRecipes: 'Рецепти:', lIngredients: 'Інгредієнти:',
    chips: [['Українська', 'українська'], ['Риба', 'риба'], ['Морепродукти', 'морепродукти'], ['Курка', 'курка'], ['Яловичина', 'яловичина'], ['Свинина', 'свинина'], ['Баранина', 'баранина'], ['Яйця', 'яйця'], ['Вегетаріанське', 'вегетаріанське'], ['Веганське', 'веганське'], ['Суп', 'суп'], ['Рис', 'рис'], ['Локшина', 'локшина'], ['Десерти', 'десерт'], ['Напої', 'напої'], ['Гречка', 'гречка'], ['Цвітна капуста', 'цвітна капуста']],
    cuisines: zip('Американська|Бразильська|Британська|Китайська|Ефіопська|Філіппінська|Французька|Грузинська|Німецька|Грецька|Угорська|Індійська|Індонезійська|Ізраїльська|Італійська|Ямайська|Японська|Корейська|Ліванська|Мексиканська|Марокканська|Перуанська|Польська|Португальська|Російська|Іспанська|Шведська|Тайська|Турецька|Українська|В\'єтнамська'),
    lc: true, full: true,
    units: { g: 'г', ml: 'мл', kg: 'кг', l: 'л', tbsp: 'ст. л.', tsp: 'ч. л.', pc: 'шт.' },
    cont: [['зубчик', 'зубчики', 'зубчиків', 'зубчика'], ['скибка', 'скибки', 'скибок', 'скибки'], ['щіпка', 'щіпки', 'щіпок', 'щіпки'], ['жменя', 'жмені', 'жменьок', 'жмені'], ['пучок', 'пучки', 'пучків', 'пучка'], ['шматок', 'шматки', 'шматків', 'шматка'], ['банка', 'банки', 'банок', 'банки'], ['головка', 'головки', 'головок', 'головки'], ['гілочка', 'гілочки', 'гілочок', 'гілочки'], ['стебло', 'стебла', 'стебел', 'стебла'], ['лист', 'листи', 'листів', 'листа'], ['смужка', 'смужки', 'смужок', 'смужки'], ['паличка', 'палички', 'паличок', 'палички']],
    cat: { sweet: 'десерт десерти солодке', drink: 'напій напої напиток', fish: 'риба морепродукти', seafood: 'морепродукти', chicken: 'курка курятина птиця м\'ясо', beef: 'яловичина м\'ясо', pork: 'свинина м\'ясо', lamb: 'баранина м\'ясо', meat: 'м\'ясо', egg: 'яйця яйце', veg: 'вегетаріанське', vegan: 'веганське', pesc: 'пескетаріанське', soup: 'суп супи' }
  };

  L.pl = {
    name: 'Polski', locale: 'pl-PL', code: 'PL',
    sub: '{n} dań z {c} kuchni narodowych na śniadanie, obiad, kolację, deser i do picia.', subLoad: 'Wczytywanie przepisów…',
    loadFail: 'Nie udało się wczytać przepisów. Odśwież stronę i spróbuj ponownie.',
    favorites: 'Ulubione', shopList: 'Lista zakupów', tracker: 'Kalorie', themeauto: 'Auto', themelight: 'Jasny', themedark: 'Ciemny', themeAria: 'Motyw: {t}. Dotknij, aby zmienić.',
    ph: 'Ryba, kurczak, barszcz…', searchAria: 'Szukaj przepisów', clearAria: 'Wyczyść wyszukiwanie',
    tip: 'Postaw minus przed słowem, aby je pominąć, np. <code>ryba -krewetki</code>. Naciśnij <code>/</code>, aby przejść do wyszukiwania.',
    chipsAria: 'Szybkie wyszukiwanie', mealAria: 'Posiłek', all: 'Wszystkie', b: 'Śniadanie', l: 'Obiad', d: 'Kolacja', s: 'Deser', x: 'Napój', filters: 'Filtry', filtersAria: 'Filtry', langAria: 'Język',
    country: 'Kraj', allCountries: 'Wszystkie kraje', diet: 'Dieta', any: 'Dowolna', veg: 'Wegetariańskie', vegan: 'Wegańskie', pesc: 'Peskatariańskie',
    calories: 'Kalorie', lt400: 'Poniżej 400', mid: 'Od 400 do 600', gt600: 'Powyżej 600', time: 'Czas', t20: 'Do 20 min', t40: 'Do 40 min', t60: 'Do 60 min',
    sort: 'Sortuj', sbest: 'Trafność', sprice: 'Najtańsze najpierw', stime: 'Najszybsze najpierw', skcal: 'Najlżejsze najpierw', sname: 'A do Z', cur: 'Ceny w',
    recipe: { one: 'przepis', few: 'przepisy', many: 'przepisów', other: 'przepisu' }, forQ: ' dla „{q}”', favTag: 'ulubione', reset: 'Wyczyść wszystko', surprise: 'Zaskocz mnie',
    foot: 'Ceny to przybliżone ceny ze sklepu, a kalorie to szacunki na jedną porcję. Traktuj je orientacyjnie.',
    noFavT: 'Brak ulubionych.', noFavB: 'Dotknij serca przy dowolnym przepisie, aby zapisać go tutaj.', noRecT: 'Nie znaleziono przepisów.', noRecB: 'Spróbuj innego słowa, np. ryba, kurczak lub ryż, albo wyczyść filtry.',
    cardPrice: '{p} / osoba', kcal: 'kcal', min: 'min', cuisinePill: 'Kuchnia {c}',
    addFav: 'Dodaj do ulubionych', savedFav: 'W ulubionych', addCart: 'Dodaj do listy zakupów', inCart: 'Na liście zakupów', print: 'Drukuj', closeRecipe: 'Zamknij przepis', closeList: 'Zamknij listę zakupów',
    favAdd: 'Dodaj „{n}” do ulubionych', favRem: 'Usuń „{n}” z ulubionych',
    people: 'Liczba osób', fewer: 'Mniej osób', more: 'Więcej osób', person: { one: 'osoba', few: 'osoby', many: 'osób', other: 'osoby' }, personFor: { one: 'osobę', few: 'osoby', many: 'osób', other: 'osoby' },
    estPrice: 'Szacowana cena', perPerson: '{p} na osobę', priceNote: 'Typowe ceny w supermarketach; w Twoim sklepie mogą się różnić zależnie od sezonu.',
    caloriesH: 'Kalorie', kcalTotal: 'kcal łącznie', kcalPer: '{e} kcal na osobę, szacunek na jedną porcję.',
    cookTime: 'Czas przygotowania', priceLevel: 'Poziom cen', ingCount: 'Składniki', ingFor: 'Składniki na {s} {p}', how: 'Jak gotować', tick: 'Zaznaczaj kolejne kroki w trakcie gotowania.',
    enNote: 'Składniki i kroki przygotowania są na razie po angielsku.',
    cartTitle: 'Lista zakupów', cartRecipes: 'Przepisy', cartTotal: 'Szacowana suma za te przepisy: {t}', cartBuy: 'Do kupienia',
    copy: 'Kopiuj listę', clear: 'Wyczyść listę', copied: 'Skopiowano', copyBlocked: 'Kopiowanie jest tu zablokowane',
    emptyList: 'Twoja lista jest pusta. Otwórz przepis, wybierz liczbę osób i dotknij <b>Dodaj do listy zakupów</b>. Składniki ze wszystkich przepisów są tu sumowane.',
    cartFewer: 'Mniej osób dla „{n}”', cartMore: 'Więcej osób dla „{n}”', cartRemove: 'Usuń „{n}” z listy', lRecipes: 'Przepisy:', lIngredients: 'Składniki:',
    chips: [['Ukraińska', 'ukraińska'], ['Ryba', 'ryba'], ['Owoce morza', 'owoce morza'], ['Kurczak', 'kurczak'], ['Wołowina', 'wołowina'], ['Wieprzowina', 'wieprzowina'], ['Jagnięcina', 'jagnięcina'], ['Jajka', 'jajka'], ['Wegetariańskie', 'wegetariańskie'], ['Wegańskie', 'wegańskie'], ['Zupa', 'zupa'], ['Ryż', 'ryż'], ['Makaron', 'makaron'], ['Desery', 'deser'], ['Napoje', 'napój'], ['Kasza gryczana', 'gryczana'], ['Kalafior', 'kalafior']],
    cuisines: zip('Amerykańska|Brazylijska|Brytyjska|Chińska|Etiopska|Filipińska|Francuska|Gruzińska|Niemiecka|Grecka|Węgierska|Indyjska|Indonezyjska|Izraelska|Włoska|Jamajska|Japońska|Koreańska|Libańska|Meksykańska|Marokańska|Peruwiańska|Polska|Portugalska|Rosyjska|Hiszpańska|Szwedzka|Tajska|Turecka|Ukraińska|Wietnamska'),
    lc: true, full: true,
    units: { g: 'g', ml: 'ml', kg: 'kg', l: 'l', tbsp: ['łyżka', 'łyżki', 'łyżek', 'łyżki'], tsp: ['łyżeczka', 'łyżeczki', 'łyżeczek', 'łyżeczki'], pc: 'szt.' },
    cont: [['ząbek', 'ząbki', 'ząbków', 'ząbka'], ['plasterek', 'plasterki', 'plasterków', 'plasterka'], ['szczypta', 'szczypty', 'szczypt', 'szczypty'], ['garść', 'garście', 'garści', 'garści'], ['pęczek', 'pęczki', 'pęczków', 'pęczka'], ['kawałek', 'kawałki', 'kawałków', 'kawałka'], ['puszka', 'puszki', 'puszek', 'puszki'], ['główka', 'główki', 'główek', 'główki'], ['gałązka', 'gałązki', 'gałązek', 'gałązki'], ['łodyga', 'łodygi', 'łodyg', 'łodygi'], ['arkusz', 'arkusze', 'arkuszy', 'arkusza'], ['plasterek', 'plasterki', 'plasterków', 'plasterka'], ['laska', 'laski', 'lasek', 'laski']],
    cat: { sweet: 'deser desery słodkie', drink: 'napój napoje napoj', fish: 'ryba ryby owoce morza', seafood: 'owoce morza', chicken: 'kurczak drób mięso', beef: 'wołowina mięso', pork: 'wieprzowina mięso', lamb: 'jagnięcina baranina mięso', meat: 'mięso', egg: 'jajka jajko', veg: 'wegetariańskie wegetariańska', vegan: 'wegańskie wegańska', pesc: 'peskatariańskie', soup: 'zupa zupy' }
  };

  L.de = {
    name: 'Deutsch', locale: 'de-DE', code: 'DE',
    sub: '{n} Gerichte aus {c} Länderküchen für Frühstück, Mittag- und Abendessen, Dessert und Getränke.', subLoad: 'Rezepte werden geladen…',
    loadFail: 'Die Rezepte konnten nicht geladen werden. Lade die Seite neu und versuche es noch einmal.',
    favorites: 'Favoriten', shopList: 'Einkaufsliste', tracker: 'Kalorienzähler', themeauto: 'Auto', themelight: 'Hell', themedark: 'Dunkel', themeAria: 'Design: {t}. Zum Wechseln tippen.',
    ph: 'Fisch, Hähnchen, Borschtsch…', searchAria: 'Rezepte suchen', clearAria: 'Suche löschen',
    tip: 'Setze ein Minus vor ein Wort, um es auszuschließen, z. B. <code>Fisch -Garnelen</code>. Drücke <code>/</code>, um zur Suche zu springen.',
    chipsAria: 'Schnellsuche', mealAria: 'Mahlzeit', all: 'Alle', b: 'Frühstück', l: 'Mittagessen', d: 'Abendessen', s: 'Dessert', x: 'Getränk', filters: 'Filter', filtersAria: 'Filter', langAria: 'Sprache',
    country: 'Land', allCountries: 'Alle Länder', diet: 'Ernährung', any: 'Beliebig', veg: 'Vegetarisch', vegan: 'Vegan', pesc: 'Pescetarisch',
    calories: 'Kalorien', lt400: 'Unter 400', mid: '400 bis 600', gt600: 'Über 600', time: 'Zeit', t20: 'Bis 20 Min.', t40: 'Bis 40 Min.', t60: 'Bis 60 Min.',
    sort: 'Sortieren', sbest: 'Beste Treffer', sprice: 'Günstigste zuerst', stime: 'Schnellste zuerst', skcal: 'Leichteste zuerst', sname: 'A bis Z', cur: 'Preise in',
    recipe: { one: 'Rezept', other: 'Rezepte' }, forQ: ' für „{q}“', favTag: 'Favoriten', reset: 'Alles zurücksetzen', surprise: 'Überrasch mich',
    foot: 'Die Preise sind grobe Supermarktschätzungen, die Kalorien Schätzungen pro Portion. Sie dienen nur als Orientierung.',
    noFavT: 'Noch keine Favoriten.', noFavB: 'Tippe bei einem Rezept auf das Herz, um es hier zu speichern.', noRecT: 'Keine Rezepte gefunden.', noRecB: 'Probiere ein anderes Wort, etwa Fisch, Hähnchen oder Reis, oder setze die Filter zurück.',
    cardPrice: '{p} / Person', kcal: 'kcal', min: 'Min.', cuisinePill: 'Küche: {c}',
    addFav: 'Zu Favoriten hinzufügen', savedFav: 'In Favoriten', addCart: 'Zur Einkaufsliste', inCart: 'In der Einkaufsliste', print: 'Drucken', closeRecipe: 'Rezept schließen', closeList: 'Einkaufsliste schließen',
    favAdd: '{n} zu Favoriten hinzufügen', favRem: '{n} aus Favoriten entfernen',
    people: 'Anzahl der Personen', fewer: 'Weniger Personen', more: 'Mehr Personen', person: { one: 'Person', other: 'Personen' },
    estPrice: 'Geschätzter Preis', perPerson: '{p} pro Person', priceNote: 'Übliche Supermarktpreise; in deinem Laden können sie je nach Saison abweichen.',
    caloriesH: 'Kalorien', kcalTotal: 'kcal insgesamt', kcalPer: '{e} kcal pro Person, geschätzt für eine Portion.',
    cookTime: 'Kochzeit', priceLevel: 'Preisniveau', ingCount: 'Zutaten', ingFor: 'Zutaten für {s} {p}', how: 'So wird’s gekocht', tick: 'Hake jeden Schritt ab, sobald du ihn erledigt hast.',
    enNote: 'Zutaten und Kochschritte sind vorerst auf Englisch.',
    cartTitle: 'Einkaufsliste', cartRecipes: 'Rezepte', cartTotal: 'Geschätzte Summe für diese Rezepte: {t}', cartBuy: 'Zu kaufen',
    copy: 'Liste kopieren', clear: 'Liste leeren', copied: 'Kopiert', copyBlocked: 'Kopieren ist hier blockiert',
    emptyList: 'Deine Liste ist leer. Öffne ein Rezept, wähle die Personenzahl und tippe auf <b>Zur Einkaufsliste</b>. Die Zutaten aller Rezepte werden hier zusammengerechnet.',
    cartFewer: 'Weniger Personen für {n}', cartMore: 'Mehr Personen für {n}', cartRemove: '{n} aus der Liste entfernen', lRecipes: 'Rezepte:', lIngredients: 'Zutaten:',
    chips: [['Ukrainisch', 'ukrainisch'], ['Fisch', 'fisch'], ['Meeresfrüchte', 'meeresfrüchte'], ['Hähnchen', 'hähnchen'], ['Rindfleisch', 'rindfleisch'], ['Schwein', 'schweinefleisch'], ['Lamm', 'lamm'], ['Eier', 'eier'], ['Vegetarisch', 'vegetarisch'], ['Vegan', 'vegan'], ['Suppe', 'suppe'], ['Reis', 'reis'], ['Nudeln', 'nudeln'], ['Desserts', 'dessert'], ['Getränke', 'getränk'], ['Buchweizen', 'buchweizen'], ['Blumenkohl', 'blumenkohl']],
    cuisines: zip('Amerikanisch|Brasilianisch|Britisch|Chinesisch|Äthiopisch|Philippinisch|Französisch|Georgisch|Deutsch|Griechisch|Ungarisch|Indisch|Indonesisch|Israelisch|Italienisch|Jamaikanisch|Japanisch|Koreanisch|Libanesisch|Mexikanisch|Marokkanisch|Peruanisch|Polnisch|Portugiesisch|Russisch|Spanisch|Schwedisch|Thailändisch|Türkisch|Ukrainisch|Vietnamesisch'),
    full: true, fracSing: true,
    units: { g: 'g', ml: 'ml', kg: 'kg', l: 'l', tbsp: 'EL', tsp: 'TL', pc: 'Stk.' },
    cont: [['Zehe', 'Zehen'], ['Scheibe', 'Scheiben'], ['Prise', 'Prisen'], ['Handvoll', 'Handvoll'], ['Bund', 'Bund'], ['Stück', 'Stück'], ['Dose', 'Dosen'], ['Kopf', 'Köpfe'], ['Zweig', 'Zweige'], ['Stängel', 'Stängel'], ['Blatt', 'Blätter'], ['Scheibe', 'Scheiben'], ['Stange', 'Stangen']],
    cat: { sweet: 'dessert desserts nachtisch süß', drink: 'getränk getränke', fish: 'fisch meeresfrüchte', seafood: 'meeresfrüchte', chicken: 'hähnchen huhn geflügel fleisch', beef: 'rindfleisch fleisch', pork: 'schweinefleisch schwein fleisch', lamb: 'lamm fleisch', meat: 'fleisch', egg: 'ei eier', veg: 'vegetarisch', vegan: 'vegan', pesc: 'pescetarisch', soup: 'suppe suppen eintopf' }
  };

  L.es = {
    name: 'Español', locale: 'es-ES', code: 'ES',
    sub: '{n} platos de {c} cocinas nacionales para desayuno, comida, cena, postre y bebidas.', subLoad: 'Cargando recetas…',
    loadFail: 'No se pudieron cargar las recetas. Recarga la página para intentarlo de nuevo.',
    favorites: 'Favoritos', shopList: 'Lista de la compra', tracker: 'Contador de calorías', themeauto: 'Auto', themelight: 'Claro', themedark: 'Oscuro', themeAria: 'Tema: {t}. Toca para cambiar.',
    ph: 'Pescado, pollo, borsch…', searchAria: 'Buscar recetas', clearAria: 'Borrar búsqueda',
    tip: 'Pon un menos delante de una palabra para excluirla, por ejemplo <code>pescado -gambas</code>. Pulsa <code>/</code> para ir a la búsqueda.',
    chipsAria: 'Búsquedas rápidas', mealAria: 'Comida', all: 'Todas', b: 'Desayuno', l: 'Comida', d: 'Cena', s: 'Postre', x: 'Bebida', filters: 'Filtros', filtersAria: 'Filtros', langAria: 'Idioma',
    country: 'País', allCountries: 'Todos los países', diet: 'Dieta', any: 'Cualquiera', veg: 'Vegetariano', vegan: 'Vegano', pesc: 'Pescetariano',
    calories: 'Calorías', lt400: 'Menos de 400', mid: 'De 400 a 600', gt600: 'Más de 600', time: 'Tiempo', t20: 'Hasta 20 min', t40: 'Hasta 40 min', t60: 'Hasta 60 min',
    sort: 'Ordenar', sbest: 'Relevancia', sprice: 'Más baratas primero', stime: 'Más rápidas primero', skcal: 'Más ligeras primero', sname: 'De la A a la Z', cur: 'Precios en',
    recipe: { one: 'receta', other: 'recetas' }, forQ: ' para «{q}»', favTag: 'favoritos', reset: 'Restablecer todo', surprise: 'Sorpréndeme',
    foot: 'Los precios son estimaciones aproximadas de supermercado y las calorías son estimaciones por ración. Úsalos como orientación.',
    noFavT: 'Aún no hay favoritos.', noFavB: 'Toca el corazón de cualquier receta para guardarla aquí.', noRecT: 'No se encontraron recetas.', noRecB: 'Prueba con otra palabra, como pescado, pollo o arroz, o restablece los filtros.',
    cardPrice: '{p} / persona', kcal: 'kcal', min: 'min', cuisinePill: 'Cocina {c}',
    addFav: 'Añadir a favoritos', savedFav: 'En favoritos', addCart: 'Añadir a la lista de la compra', inCart: 'En la lista de la compra', print: 'Imprimir', closeRecipe: 'Cerrar receta', closeList: 'Cerrar lista de la compra',
    favAdd: 'Añadir {n} a favoritos', favRem: 'Quitar {n} de favoritos',
    people: 'Número de personas', fewer: 'Menos personas', more: 'Más personas', person: { one: 'persona', other: 'personas' },
    estPrice: 'Precio estimado', perPerson: '{p} por persona', priceNote: 'Precios habituales de supermercado; en tu tienda pueden variar según la temporada.',
    caloriesH: 'Calorías', kcalTotal: 'kcal en total', kcalPer: '{e} kcal por persona, estimadas para una ración.',
    cookTime: 'Tiempo de cocción', priceLevel: 'Nivel de precio', ingCount: 'Ingredientes', ingFor: 'Ingredientes para {s} {p}', how: 'Cómo cocinar', tick: 'Marca cada paso a medida que lo hagas.',
    enNote: 'Los ingredientes y los pasos de cocina se muestran por ahora en inglés.',
    cartTitle: 'Lista de la compra', cartRecipes: 'Recetas', cartTotal: 'Total estimado de estas recetas: {t}', cartBuy: 'Ingredientes por comprar',
    copy: 'Copiar lista', clear: 'Vaciar lista', copied: 'Copiado', copyBlocked: 'Aquí el copiado está bloqueado',
    emptyList: 'Tu lista está vacía. Abre una receta, elige el número de personas y toca <b>Añadir a la lista de la compra</b>. Los ingredientes de todas las recetas se suman aquí.',
    cartFewer: 'Menos personas para {n}', cartMore: 'Más personas para {n}', cartRemove: 'Quitar {n} de la lista', lRecipes: 'Recetas:', lIngredients: 'Ingredientes:',
    chips: [['Ucraniana', 'ucraniana'], ['Pescado', 'pescado'], ['Mariscos', 'mariscos'], ['Pollo', 'pollo'], ['Ternera', 'ternera'], ['Cerdo', 'cerdo'], ['Cordero', 'cordero'], ['Huevos', 'huevos'], ['Vegetariano', 'vegetariano'], ['Vegano', 'vegano'], ['Sopa', 'sopa'], ['Arroz', 'arroz'], ['Fideos', 'fideos'], ['Postres', 'postre'], ['Bebidas', 'bebida'], ['Alforfón', 'alforfon'], ['Coliflor', 'coliflor']],
    cuisines: zip('Estadounidense|Brasileña|Británica|China|Etíope|Filipina|Francesa|Georgiana|Alemana|Griega|Húngara|India|Indonesia|Israelí|Italiana|Jamaicana|Japonesa|Coreana|Libanesa|Mexicana|Marroquí|Peruana|Polaca|Portuguesa|Rusa|Española|Sueca|Tailandesa|Turca|Ucraniana|Vietnamita'),
    lc: true, full: true, fracSing: true,
    units: { g: 'g', ml: 'ml', kg: 'kg', l: 'l', tbsp: ['cucharada', 'cucharadas'], tsp: ['cucharadita', 'cucharaditas'], pc: 'ud.' },
    cont: [['diente', 'dientes'], ['rebanada', 'rebanadas'], ['pizca', 'pizcas'], ['puñado', 'puñados'], ['manojo', 'manojos'], ['trozo', 'trozos'], ['lata', 'latas'], ['cabeza', 'cabezas'], ['ramita', 'ramitas'], ['tallo', 'tallos'], ['lámina', 'láminas'], ['loncha', 'lonchas'], ['rama', 'ramas']],
    cat: { sweet: 'postre postres dulce', drink: 'bebida bebidas', fish: 'pescado mariscos', seafood: 'mariscos', chicken: 'pollo carne', beef: 'ternera res carne', pork: 'cerdo carne', lamb: 'cordero carne', meat: 'carne', egg: 'huevo huevos', veg: 'vegetariano', vegan: 'vegano', pesc: 'pescetariano', soup: 'sopa sopas caldo' }
  };

  L.fr = {
    name: 'Français', locale: 'fr-FR', code: 'FR',
    sub: '{n} plats de {c} cuisines nationales pour le petit-déjeuner, le déjeuner, le dîner, le dessert et les boissons.', subLoad: 'Chargement des recettes…',
    loadFail: 'Impossible de charger les recettes. Rechargez la page pour réessayer.',
    favorites: 'Favoris', shopList: 'Liste de courses', tracker: 'Compteur de calories', themeauto: 'Auto', themelight: 'Clair', themedark: 'Sombre', themeAria: 'Thème : {t}. Touchez pour changer.',
    ph: 'Poisson, poulet, bortsch…', searchAria: 'Rechercher des recettes', clearAria: 'Effacer la recherche',
    tip: 'Mettez un tiret devant un mot pour l’exclure, par exemple <code>poisson -crevettes</code>. Appuyez sur <code>/</code> pour aller à la recherche.',
    chipsAria: 'Recherches rapides', mealAria: 'Repas', all: 'Tous', b: 'Petit-déj.', l: 'Déjeuner', d: 'Dîner', s: 'Dessert', x: 'Boisson', filters: 'Filtres', filtersAria: 'Filtres', langAria: 'Langue',
    country: 'Pays', allCountries: 'Tous les pays', diet: 'Régime', any: 'Tous', veg: 'Végétarien', vegan: 'Végan', pesc: 'Pescétarien',
    calories: 'Calories', lt400: 'Moins de 400', mid: 'De 400 à 600', gt600: 'Plus de 600', time: 'Durée', t20: 'Jusqu’à 20 min', t40: 'Jusqu’à 40 min', t60: 'Jusqu’à 60 min',
    sort: 'Trier', sbest: 'Pertinence', sprice: 'Moins chers d’abord', stime: 'Plus rapides d’abord', skcal: 'Plus légers d’abord', sname: 'De A à Z', cur: 'Prix en',
    recipe: { one: 'recette', other: 'recettes' }, forQ: ' pour « {q} »', favTag: 'favoris', reset: 'Tout réinitialiser', surprise: 'Surprenez-moi',
    foot: 'Les prix sont des estimations approximatives de supermarché et les calories des estimations pour une portion. Prenez-les comme repère.',
    noFavT: 'Aucun favori pour l’instant.', noFavB: 'Touchez le cœur d’une recette pour l’enregistrer ici.', noRecT: 'Aucune recette trouvée.', noRecB: 'Essayez un autre mot, comme poisson, poulet ou riz, ou réinitialisez les filtres.',
    cardPrice: '{p} / personne', kcal: 'kcal', min: 'min', cuisinePill: 'Cuisine {c}',
    addFav: 'Ajouter aux favoris', savedFav: 'Dans les favoris', addCart: 'Ajouter à la liste de courses', inCart: 'Dans la liste de courses', print: 'Imprimer', closeRecipe: 'Fermer la recette', closeList: 'Fermer la liste de courses',
    favAdd: 'Ajouter {n} aux favoris', favRem: 'Retirer {n} des favoris',
    people: 'Nombre de personnes', fewer: 'Moins de personnes', more: 'Plus de personnes', person: { one: 'personne', other: 'personnes' },
    estPrice: 'Prix estimé', perPerson: '{p} par personne', priceNote: 'Prix habituels de supermarché ; dans votre magasin, ils varient selon la saison.',
    caloriesH: 'Calories', kcalTotal: 'kcal au total', kcalPer: '{e} kcal par personne, estimées pour une portion.',
    cookTime: 'Temps de cuisson', priceLevel: 'Niveau de prix', ingCount: 'Ingrédients', ingFor: 'Ingrédients pour {s} {p}', how: 'Comment cuisiner', tick: 'Cochez chaque étape au fur et à mesure.',
    enNote: 'Les ingrédients et les étapes de préparation sont pour l’instant en anglais.',
    cartTitle: 'Liste de courses', cartRecipes: 'Recettes', cartTotal: 'Total estimé pour ces recettes : {t}', cartBuy: 'Ingrédients à acheter',
    copy: 'Copier la liste', clear: 'Vider la liste', copied: 'Copié', copyBlocked: 'La copie est bloquée ici',
    emptyList: 'Votre liste est vide. Ouvrez une recette, choisissez le nombre de personnes et touchez <b>Ajouter à la liste de courses</b>. Les ingrédients de toutes les recettes s’additionnent ici.',
    cartFewer: 'Moins de personnes pour {n}', cartMore: 'Plus de personnes pour {n}', cartRemove: 'Retirer {n} de la liste', lRecipes: 'Recettes :', lIngredients: 'Ingrédients :',
    chips: [['Ukrainienne', 'ukrainienne'], ['Poisson', 'poisson'], ['Fruits de mer', 'fruits de mer'], ['Poulet', 'poulet'], ['Bœuf', 'bœuf'], ['Porc', 'porc'], ['Agneau', 'agneau'], ['Œufs', 'œufs'], ['Végétarien', 'végétarien'], ['Végan', 'végan'], ['Soupe', 'soupe'], ['Riz', 'riz'], ['Nouilles', 'nouilles'], ['Desserts', 'dessert'], ['Boissons', 'boisson'], ['Sarrasin', 'sarrasin'], ['Chou-fleur', 'chou fleur']],
    cuisines: zip('Américaine|Brésilienne|Britannique|Chinoise|Éthiopienne|Philippine|Française|Géorgienne|Allemande|Grecque|Hongroise|Indienne|Indonésienne|Israélienne|Italienne|Jamaïcaine|Japonaise|Coréenne|Libanaise|Mexicaine|Marocaine|Péruvienne|Polonaise|Portugaise|Russe|Espagnole|Suédoise|Thaïlandaise|Turque|Ukrainienne|Vietnamienne'),
    lc: true, full: true,
    units: { g: 'g', ml: 'ml', kg: 'kg', l: 'l', tbsp: 'c. à soupe', tsp: 'c. à café', pc: '' },
    cont: [['gousse', 'gousses'], ['tranche', 'tranches'], ['pincée', 'pincées'], ['poignée', 'poignées'], ['botte', 'bottes'], ['morceau', 'morceaux'], ['boîte', 'boîtes'], ['tête', 'têtes'], ['brin', 'brins'], ['branche', 'branches'], ['feuille', 'feuilles'], ['tranche', 'tranches'], ['bâton', 'bâtons']],
    cat: { sweet: 'dessert desserts sucré', drink: 'boisson boissons', fish: 'poisson fruits de mer', seafood: 'fruits de mer', chicken: 'poulet volaille viande', beef: 'bœuf boeuf viande', pork: 'porc viande', lamb: 'agneau viande', meat: 'viande', egg: 'œuf œufs oeuf oeufs', veg: 'végétarien', vegan: 'végan végane', pesc: 'pescétarien', soup: 'soupe soupes potage' }
  };

  /* Ingredient words: english words (comma separated) = uk ; pl ; de ; es ; fr. Used so people can search ingredients in their own language. */
  var ING = [
    'chicken=курка курятина;kurczak;hähnchen huhn;pollo;poulet', 'beef=яловичина;wołowina;rindfleisch;ternera res;bœuf boeuf', 'pork=свинина;wieprzowina;schweinefleisch;cerdo;porc',
    'lamb,mutton,goat=баранина ягня;jagnięcina baranina;lamm;cordero;agneau', 'veal=телятина;cielęcina;kalb;ternera;veau', 'duck=качка;kaczka;ente;pato;canard', 'turkey=індичка;indyk;pute truthahn;pavo;dinde',
    'mince=фарш;mielone;hackfleisch;carne picada;viande hachée', 'rib,ribs=реберця;żeberka;rippchen;costillas;côtes', 'bacon=бекон;boczek bekon;speck;beicon bacon panceta;lard bacon', 'sausage,kielbasa=ковбаса сосиски;kiełbasa;wurst würstchen;salchicha chorizo;saucisse',
    'ham=шинка;szynka;schinken;jamón jamon;jambon', 'fish=риба;ryba;fisch;pescado;poisson', 'salmon=лосось;łosoś;lachs;salmón salmon;saumon', 'tuna=тунець;tuńczyk;thunfisch;atún atun;thon', 'cod=тріска;dorsz;kabeljau;bacalao;cabillaud morue',
    'haddock=пікша;łupacz;schellfisch;eglefino;églefin', 'trout=форель;pstrąg;forelle;trucha;truite', 'carp=короп;karp;karpfen;carpa;carpe', 'herring=оселедець;śledź;hering;arenque;hareng', 'sardine,sardines=сардини;sardynki;sardinen;sardinas;sardines',
    'mackerel=скумбрія;makrela;makrele;caballa;maquereau', 'anchovy,anchovies=анчоуси;anchois;sardellen;anchoas;anchois', 'bass=сібас;labraks;wolfsbarsch;lubina;bar', 'bream=дорада;dorada;dorade;dorada;daurade', 'hake=хек;morszczuk;seehecht;merluza;merlu', 'tilapia=тиляпія;tilapia;tilapia;tilapia;tilapia',
    'shrimp,prawn,prawns=креветки;krewetki;garnelen;gambas camarones;crevettes', 'squid,calamari=кальмар;kalmar;tintenfisch;calamar;calmar', 'mussel,mussels=мідії;omułki małże;muscheln;mejillones;moules', 'clam,clams=молюски;małże;venusmuscheln;almejas;palourdes',
    'crab=краб;krab;krabbe;cangrejo;crabe', 'octopus=восьминіг;ośmiornica;oktopus;pulpo;poulpe', 'egg,eggs,yolk=яйце яйця;jajko jajka;ei eier;huevo huevos;œuf oeuf œufs oeufs',
    'potato,potatoes=картопля;ziemniaki;kartoffel kartoffeln;patata patatas papa;pomme de terre pommes', 'tomato,tomatoes=помідор томат;pomidor;tomate;tomate;tomate', 'onion=цибуля;cebula;zwiebel;cebolla;oignon', 'garlic=часник;czosnek;knoblauch;ajo;ail',
    'carrot=морква;marchew;karotte möhre;zanahoria;carotte', 'cabbage=капуста;kapusta;kohl;col repollo;chou', 'sauerkraut=квашена капуста;kiszona kapusta;sauerkraut;chucrut;choucroute', 'mushroom,mushrooms=гриби;grzyby pieczarki;pilze champignons;setas champiñones;champignons',
    'beetroot,beet=буряк;burak;rote bete;remolacha;betterave', 'cucumber=огірок;ogórek;gurke;pepino;concombre', 'pepper=перець;papryka pieprz;paprika pfeffer;pimiento pimienta;poivron poivre', 'chilli,chili=чилі;chili;chili;guindilla chile;piment',
    'spinach=шпинат;szpinak;spinat;espinacas;épinards epinards', 'lettuce=салат;sałata;salat;lechuga;laitue salade', 'broccoli=броколі;brokuły;brokkoli;brócoli brocoli;brocoli', 'cauliflower=цвітна капуста;kalafior;blumenkohl;coliflor;chou-fleur',
    'courgette,zucchini=кабачок цукіні;cukinia;zucchini;calabacín;courgette', 'aubergine,eggplant=баклажан;bakłażan;aubergine;berenjena;aubergine', 'pumpkin=гарбуз;dynia;kürbis;calabaza;courge potiron', 'corn=кукурудза;kukurydza;mais;maíz maiz;maïs mais',
    'pea,peas=горох горошок;groszek groch;erbsen;guisantes;petits pois', 'bean,beans=квасоля;fasola;bohnen;alubias judías frijoles;haricots', 'lentil,lentils=сочевиця;soczewica;linsen;lentejas;lentilles', 'chickpea,chickpeas=нут;ciecierzyca;kichererbsen;garbanzos;pois chiches',
    'leek=порей цибуля-порей;por;lauch;puerro;poireau', 'celery=селера;seler;sellerie;apio;céleri', 'radish=редиска;rzodkiewka;radieschen;rábano;radis', 'avocado=авокадо;awokado;avocado;aguacate;avocat', 'tofu=тофу;tofu;tofu;tofu;tofu',
    'rice=рис;ryż;reis;arroz;riz', 'noodle,noodles,vermicelli,udon,ramen=локшина;makaron;nudeln;fideos;nouilles', 'pasta,macaroni=паста макарони;makaron;pasta nudeln;pasta macarrones;pâtes pates', 'spaghetti=спагеті;spaghetti;spaghetti;espaguetis;spaghetti',
    'bread,toast,baguette,ciabatta=хліб;chleb;brot;pan;pain', 'pita=піта;pita;pita fladenbrot;pita;pita', 'tortilla=тортилья;tortilla;tortilla;tortilla;tortilla', 'flour=борошно;mąka;mehl;harina;farine', 'oat,oats,oatmeal=вівсянка вівсяні;owsianka płatki owsiane;haferflocken hafer;avena;flocons avoine',
    'buckwheat=гречка;kasza gryczana;buchweizen;trigo sarraceno;sarrasin', 'millet=пшоно;kasza jaglana;hirse;mijo;millet', 'semolina=манка;kasza manna;grieß;sémola;semoule', 'couscous=кускус;kuskus;couscous;cuscús;couscous',
    'butter=вершкове масло;masło;butter;mantequilla;beurre', 'milk=молоко;mleko;milch;leche;lait', 'cream=вершки;śmietana śmietanka;sahne;nata crema;crème creme', 'cheese=сир;ser;käse;queso;fromage', 'yogurt=йогурт;jogurt;joghurt;yogur;yaourt',
    'feta,brynza=фета бринза;feta;feta;feta;feta', 'mozzarella=моцарела;mozzarella;mozzarella;mozzarella;mozzarella', 'parmesan=пармезан;parmezan;parmesan;parmesano;parmesan', 'kefir=кефір;kefir;kefir;kéfir;kéfir',
    'apple=яблуко;jabłko;apfel;manzana;pomme', 'lemon=лимон;cytryna;zitrone;limón limon;citron', 'lime=лайм;limonka;limette;lima;citron vert', 'orange=апельсин;pomarańcza;orange;naranja;orange', 'banana=банан;banan;banane;plátano platano;banane',
    'berry,berries,strawberry,blueberry,raspberry=ягоди;jagody;beeren;frutos rojos bayas;baies', 'cherry,cherries=вишня;wiśnia;kirsche;cereza;cerise', 'fig,figs=інжир;figi;feigen;higos;figues', 'prune,prunes=чорнослив;suszone śliwki;backpflaumen;ciruelas pasas;pruneaux', 'apricot=абрикос;morela;aprikose;albaricoque;abricot',
    'walnut,walnuts=волоський горіх;orzechy włoskie;walnüsse;nueces;noix', 'peanut,peanuts=арахіс;orzeszki ziemne;erdnüsse;cacahuetes;cacahuètes', 'almond,almonds=мигдаль;migdały;mandeln;almendras;amandes', 'honey=мед;miód;honig;miel;miel', 'sugar=цукор;cukier;zucker;azúcar azucar;sucre',
    'chocolate=шоколад;czekolada;schokolade;chocolate;chocolat', 'coconut=кокос;kokos;kokos;coco;coco', 'olive,olives=оливки маслини;oliwki;oliven;aceitunas;olives', 'caper,capers=каперси;kapary;kapern;alcaparras;câpres capres', 'tahini=тахіні;tahini;tahini;tahini;tahini',
    'dill=кріп;koperek;dill;eneldo;aneth', 'parsley=петрушка;pietruszka;petersilie;perejil;persil', 'basil=базилік;bazylia;basilikum;albahaca;basilic', 'coriander,cilantro=коріандр кінза;kolendra;koriander;cilantro coriandro;coriandre', 'mint=м\'ята;mięta;minze;menta;menthe',
    'thyme=чебрець;tymianek;thymian;tomillo;thym', 'ginger=імбир;imbir;ingwer;jengibre;gingembre', 'cinnamon=кориця;cynamon;zimt;canela;cannelle', 'turmeric=куркума;kurkuma;kurkuma;cúrcuma curcuma;curcuma', 'cumin=кмин зіра;kmin;kreuzkümmel;comino;cumin',
    'paprika=паприка;papryka;paprika;pimentón pimenton;paprika', 'saffron=шафран;szafran;safran;azafrán azafran;safran', 'mustard=гірчиця;musztarda;senf;mostaza;moutarde', 'vinegar=оцет;ocet;essig;vinagre;vinaigre', 'oil=олія;olej;öl;aceite;huile',
    'wine=вино;wino;wein;vino;vin', 'beer=пиво;piwo;bier;cerveza;bière biere', 'stock,broth=бульйон;bulion;brühe;caldo;bouillon', 'soy=соєвий соя;sojowy soja;soja;soja;soja', 'yeast=дріжджі;drożdże;hefe;levadura;levure', 'vanilla=ваніль;wanilia;vanille;vainilla;vanille'
  ];
  var ING_IDX = { en: [] };
  var order = ['uk', 'pl', 'de', 'es', 'fr'];
  order.forEach(function (l) { ING_IDX[l] = []; });
  ING.forEach(function (s) {
    var kv = s.split('='), keys = kv[0].split(','), parts = kv[1].split(';');
    order.forEach(function (l, i) { ING_IDX[l].push([keys, parts[i]]); });
  });

  var NEWSTR = {
    en: { share: 'Share', linkCopied: 'Link copied', cook: 'Cook mode', related: 'You may also like', cookHint: 'The screen stays awake while cook mode is on.' },
    uk: { share: 'Поділитися', linkCopied: 'Посилання скопійовано', cook: 'Режим готування', related: 'Вам також може сподобатися', cookHint: 'Поки ввімкнено режим готування, екран не гасне.' },
    pl: { share: 'Udostępnij', linkCopied: 'Skopiowano link', cook: 'Tryb gotowania', related: 'Może Ci się spodobać', cookHint: 'Gdy tryb gotowania jest włączony, ekran nie wygasa.' },
    de: { share: 'Teilen', linkCopied: 'Link kopiert', cook: 'Kochmodus', related: 'Das könnte dir auch gefallen', cookHint: 'Im Kochmodus bleibt der Bildschirm an.' },
    es: { share: 'Compartir', linkCopied: 'Enlace copiado', cook: 'Modo cocina', related: 'También te puede gustar', cookHint: 'En el modo cocina la pantalla no se apaga.' },
    fr: { share: 'Partager', linkCopied: 'Lien copié', cook: 'Mode cuisine', related: 'Vous aimerez aussi', cookHint: 'En mode cuisine, l’écran reste allumé.' }
  };
  Object.keys(NEWSTR).forEach(function (l) { Object.keys(NEWSTR[l]).forEach(function (k) { L[l][k] = NEWSTR[l][k]; }); });

  var TSTR = {
    en: { tStart: 'Start a {m} minute timer', tStop: 'Stop timer', tDone: 'Time is up', tStep: 'Step {n}' },
    uk: { tStart: 'Запустити таймер на {m} хв', tStop: 'Зупинити таймер', tDone: 'Час вийшов', tStep: 'Крок {n}' },
    pl: { tStart: 'Włącz minutnik na {m} min', tStop: 'Zatrzymaj minutnik', tDone: 'Czas minął', tStep: 'Krok {n}' },
    de: { tStart: 'Timer für {m} Minuten starten', tStop: 'Timer stoppen', tDone: 'Die Zeit ist um', tStep: 'Schritt {n}' },
    es: { tStart: 'Iniciar temporizador de {m} minutos', tStop: 'Detener temporizador', tDone: 'Se acabó el tiempo', tStep: 'Paso {n}' },
    fr: { tStart: 'Lancer un minuteur de {m} minutes', tStop: 'Arrêter le minuteur', tDone: 'Le temps est écoulé', tStep: 'Étape {n}' }
  };
  Object.keys(TSTR).forEach(function (l) { Object.keys(TSTR[l]).forEach(function (k) { L[l][k] = TSTR[l][k]; }); });

  var PSTR = {
    en: { plan: 'Meal plan', planLbl: 'Add to meal plan', planEmpty: 'Your meal plan is empty. Open a recipe and tap a day under <b>Add to meal plan</b>.', planCart: 'Add all to shopping list', planClear: 'Clear plan', planDone: 'Added to the shopping list', closePlan: 'Close meal plan', planNone: 'Nothing planned' },
    uk: { plan: 'План харчування', planLbl: 'Додати до плану харчування', planEmpty: 'Ваш план порожній. Відкрийте рецепт і натисніть на день у розділі <b>Додати до плану харчування</b>.', planCart: 'Додати все до списку покупок', planClear: 'Очистити план', planDone: 'Додано до списку покупок', closePlan: 'Закрити план харчування', planNone: 'Нічого не заплановано' },
    pl: { plan: 'Plan posiłków', planLbl: 'Dodaj do planu posiłków', planEmpty: 'Twój plan posiłków jest pusty. Otwórz przepis i wybierz dzień w sekcji <b>Dodaj do planu posiłków</b>.', planCart: 'Dodaj wszystko do listy zakupów', planClear: 'Wyczyść plan', planDone: 'Dodano do listy zakupów', closePlan: 'Zamknij plan posiłków', planNone: 'Nic nie zaplanowano' },
    de: { plan: 'Wochenplan', planLbl: 'Zum Wochenplan hinzufügen', planEmpty: 'Dein Wochenplan ist leer. Öffne ein Rezept und tippe unter <b>Zum Wochenplan hinzufügen</b> auf einen Tag.', planCart: 'Alles auf die Einkaufsliste', planClear: 'Plan leeren', planDone: 'Zur Einkaufsliste hinzugefügt', closePlan: 'Wochenplan schließen', planNone: 'Nichts geplant' },
    es: { plan: 'Plan semanal', planLbl: 'Añadir al plan semanal', planEmpty: 'Tu plan semanal está vacío. Abre una receta y pulsa un día en <b>Añadir al plan semanal</b>.', planCart: 'Añadir todo a la lista de la compra', planClear: 'Vaciar el plan', planDone: 'Añadido a la lista de la compra', closePlan: 'Cerrar el plan semanal', planNone: 'Nada planificado' },
    fr: { plan: 'Menu de la semaine', planLbl: 'Ajouter au menu de la semaine', planEmpty: 'Votre menu est vide. Ouvrez une recette et touchez un jour sous <b>Ajouter au menu de la semaine</b>.', planCart: 'Tout ajouter à la liste de courses', planClear: 'Vider le menu', planDone: 'Ajouté à la liste de courses', closePlan: 'Fermer le menu de la semaine', planNone: 'Rien de prévu' }
  };
  Object.keys(PSTR).forEach(function (l) { Object.keys(PSTR[l]).forEach(function (k) { L[l][k] = PSTR[l][k]; }); });

  var NSTR = {
    en: { notes: 'My notes', notesPh: 'Your tweaks and tips for next time…', rate: 'My rating', rateAria: '{n} of 5 stars', backup: 'Back up my data', restore: 'Restore from backup', restoreOk: 'Data restored', restoreBad: 'That file is not a Kitchen Atlas backup' },
    uk: { notes: 'Мої нотатки', notesPh: 'Ваші зміни й поради на наступний раз…', rate: 'Моя оцінка', rateAria: '{n} з 5 зірок', backup: 'Зберегти мої дані', restore: 'Відновити з копії', restoreOk: 'Дані відновлено', restoreBad: 'Це не файл резервної копії Kitchen Atlas' },
    pl: { notes: 'Moje notatki', notesPh: 'Twoje zmiany i wskazówki na następny raz…', rate: 'Moja ocena', rateAria: '{n} z 5 gwiazdek', backup: 'Zapisz moje dane', restore: 'Przywróć z kopii', restoreOk: 'Dane przywrócone', restoreBad: 'To nie jest plik kopii zapasowej Kitchen Atlas' },
    de: { notes: 'Meine Notizen', notesPh: 'Deine Änderungen und Tipps fürs nächste Mal…', rate: 'Meine Bewertung', rateAria: '{n} von 5 Sternen', backup: 'Meine Daten sichern', restore: 'Aus Sicherung wiederherstellen', restoreOk: 'Daten wiederhergestellt', restoreBad: 'Das ist keine Kitchen-Atlas-Sicherung' },
    es: { notes: 'Mis notas', notesPh: 'Tus cambios y consejos para la próxima vez…', rate: 'Mi valoración', rateAria: '{n} de 5 estrellas', backup: 'Guardar mis datos', restore: 'Restaurar desde copia', restoreOk: 'Datos restaurados', restoreBad: 'Ese archivo no es una copia de seguridad de Kitchen Atlas' },
    fr: { notes: 'Mes notes', notesPh: 'Vos ajustements et astuces pour la prochaine fois…', rate: 'Ma note', rateAria: '{n} étoiles sur 5', backup: 'Sauvegarder mes données', restore: 'Restaurer une sauvegarde', restoreOk: 'Données restaurées', restoreBad: 'Ce fichier n’est pas une sauvegarde de Kitchen Atlas' }
  };
  Object.keys(NSTR).forEach(function (l) { Object.keys(NSTR[l]).forEach(function (k) { L[l][k] = NSTR[l][k]; }); });

  window.KA_LANGS = L;
  window.KA_ORDER = ['en', 'uk', 'pl', 'de', 'es', 'fr'];
  window.KA_ING = ING_IDX;
})();
