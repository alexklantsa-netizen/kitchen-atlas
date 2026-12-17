# Builds i18n/<lang>-recipes.json from data/<lang>/*.txt and checks it against recipes.json.
# Usage: python data/i18n_recipes.py uk|pl|de|es|fr [--final]
# Each line:  id|ingredient;ingredient;...|step~step~step~step
# Ingredient lines hold only the name (nominative); the amount and unit come from the English recipe and scale automatically.
import json, glob, re, sys
LANG = sys.argv[1]
CYR = LANG == 'uk'  # uk: flag Latin letters; other langs: flag Cyrillic letters
recipes = json.load(open('recipes.json', encoding='utf-8'))
by = {r['id']: r for r in recipes}
CONT = re.compile(r'^[\d./]+\s+(clove|cloves|slice|slices|pinch|pinches|handful|bunch|bunches|piece|pieces|tin|tins|can|head|heads|sprig|sprigs|stalk|stalks|sheet|sheets|rasher|rashers|stick|sticks)\s+\S', re.I)
CONTX = {'uk': r'зубчик|скибк|щіпк|жмен|пучок|пучк|банк|головк|гілочк|стебл|смужк|паличк', 'pl': r'ząbek|ząbk|plaster|szczypt|garść|garści|pęczek|pęczk|kawałek|kawałk|puszk|główk|gałąz|łodyg|arkusz|lask', 'de': r'Zehe|Scheibe|Prise|Handvoll|Bund|Stück|Dose|Kopf|Köpfe|Zweig|Stängel|Stiel|Blatt|Blätter|Stange', 'es': r'diente|rebanada|pizca|puñado|manojo|trozo|lata|cabeza|ramita|tallo|lámina|loncha|rama', 'fr': r'gousse|tranche|pincée|poignée|botte|morceau|boîte|tête|brin|branche|feuille|bâton'}
CONTUK = re.compile(CONTX[LANG], re.I)
LATIN = re.compile(r'[A-Za-z]{2,}' if CYR else r'[А-Яа-яЁё]+')
out, warn = {}, []
for f in sorted(glob.glob('data/%s/*.txt' % LANG)):
    for ln, line in enumerate(open(f, encoding='utf-8'), 1):
        line = line.rstrip('\r\n')
        if not line.strip():
            continue
        p = line.split('|')
        if len(p) != 3 or not p[0].isdigit():
            sys.exit('bad line %s:%d %r' % (f, ln, line[:60]))
        i = int(p[0])
        if i not in by:
            sys.exit('unknown id %d' % i)
        if i in out:
            sys.exit('duplicate id %d' % i)
        ing = [x.strip() for x in p[1].split(';')]
        steps = [x.strip() for x in p[2].split('~')]
        r = by[i]
        if len(ing) != len(r['i']):
            sys.exit('#%d ingredient count %d != %d: %s' % (i, len(ing), len(r['i']), r['n']))
        if len(steps) != len(r['s']):
            sys.exit('#%d step count %d != %d: %s' % (i, len(steps), len(r['s']), r['n']))
        if not all(ing) or not all(steps):
            sys.exit('#%d empty part' % i)
        for k, (e, u) in enumerate(zip(r['i'], ing)):
            if CONT.match(e) and CONTUK.search(u):
                warn.append('#%d ing %d container word repeated: %s | %s' % (i, k + 1, e, u))
            if re.match(r'^[\d./]+\s', u):
                warn.append('#%d ing %d starts with a number: %s' % (i, k + 1, u))
        for k, (e, u) in enumerate(zip(r['s'], steps)):
            ne = sorted(re.findall(r'\d+', e)); nu = sorted(re.findall(r'\d+', u))
            if ne != nu:
                warn.append('#%d step %d numbers differ: %s -> %s' % (i, k + 1, ne, nu))
            lat = LATIN.findall(re.sub(r'°C', '', u))
            if lat:
                warn.append('#%d step %d latin: %s' % (i, k + 1, lat))
        for k, u in enumerate(ing):
            lat = LATIN.findall(u)
            if lat:
                warn.append('#%d ing %d latin: %s' % (i, k + 1, lat))
        out[i] = [ing, steps]
miss = [i for i in by if i not in out]
print('translated %d of %d' % (len(out), len(by)))
if warn:
    print('\n'.join(warn[:60]))
    if len(warn) > 60:
        print('... %d more warnings' % (len(warn) - 60))
if '--final' in sys.argv:
    if miss:
        sys.exit('missing %d recipes, first: %s' % (len(miss), miss[:10]))
    json.dump({str(k): v for k, v in sorted(out.items())}, open('i18n/%s-recipes.json' % LANG, 'w', encoding='utf-8'), ensure_ascii=False, separators=(',', ':'))
    print('wrote i18n/%s-recipes.json' % LANG)
