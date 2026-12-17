# Builds i18n/<lang>.json (id -> dish name) from data/names/*.txt.
# Each line: English name|uk|pl|de|es|fr   (matched to recipes.json by the English name)
import json, glob, sys
LANGS = ['uk', 'pl', 'de', 'es', 'fr']
recipes = json.load(open('recipes.json', encoding='utf-8'))
tr = {}
for f in sorted(glob.glob('data/names/*.txt')):
    for ln, line in enumerate(open(f, encoding='utf-8'), 1):
        line = line.rstrip('\n')
        if not line.strip():
            continue
        p = line.split('|')
        if len(p) != 1 + len(LANGS) or not all(x.strip() for x in p):
            sys.exit('bad line %s:%d: %r' % (f, ln, line[:60]))
        if p[0] in tr:
            sys.exit('duplicate ' + p[0])
        tr[p[0]] = p[1:]
names = {r['n'] for r in recipes}
miss = [n for n in names if n not in tr]
extra = [n for n in tr if n not in names]
if miss or extra:
    sys.exit('missing %s\nextra %s' % (miss[:10], extra[:10]))
for i, l in enumerate(LANGS):
    out = {str(r['id']): tr[r['n']][i] for r in recipes}
    json.dump(out, open('i18n/%s.json' % l, 'w', encoding='utf-8'), ensure_ascii=False, separators=(',', ':'))
print('ok', len(recipes), 'names x', len(LANGS), 'languages')
